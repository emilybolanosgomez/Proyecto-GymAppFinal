const supabase = require('../config/supabase');


// ============================================
// HELPERS
// ============================================

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Calcula un estado de alerta de membresía a partir de la
// fecha_fin de la membresía más reciente del cliente.
const calcularAlertaMembresia = (membresias) => {

  if (!Array.isArray(membresias) || membresias.length === 0) {
    return { estado: 'sin_membresia', diasRestantes: null, membresia: null };
  }

  // Tomamos la membresía con fecha_fin más reciente (la vigente/última)
  const ordenadas = [...membresias].sort((a, b) => {
    return new Date(b.fecha_fin) - new Date(a.fecha_fin);
  });

  const ultima = ordenadas[0];

  if (!ultima.fecha_fin) {
    return { estado: 'sin_membresia', diasRestantes: null, membresia: ultima };
  }

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const fin = new Date(ultima.fecha_fin);
  fin.setHours(0, 0, 0, 0);

  const diasRestantes = Math.round((fin - hoy) / (1000 * 60 * 60 * 24));

  let estado = 'al_dia';

  if (diasRestantes < 0) {
    estado = 'vencida';
  } else if (diasRestantes <= 7) {
    estado = 'por_vencer';
  }

  return { estado, diasRestantes, membresia: ultima };

};


// ============================================
// OBTENER CLIENTES (con datos de persona y alerta de membresía)
// ============================================
const getClients = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('cliente')
      .select(`
        *,
        persona (
          id_persona,
          nombre,
          apellido1,
          apellido2,
          cedula,
          email,
          telefono,
          direccion,
          fecha_nac
        ),
        membresia (
          id_membresia,
          nombre,
          tipo,
          fecha_inicio,
          fecha_fin,
          estado
        )
      `)
      .order('id_cliente', { ascending: false });

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    const clientesConAlerta = (data || []).map(cliente => {

      const alerta = calcularAlertaMembresia(cliente.membresia);

      return {
        ...cliente,
        alertaMembresia: alerta
      };

    });

    res.json(clientesConAlerta);

  } catch (error) {

    res.status(500).json({
      error: 'Error interno obteniendo clientes'
    });

  }

};


// ============================================
// OBTENER UN CLIENTE POR ID (para el modal de edición)
// ============================================
const getClientById = async (req, res) => {

  try {

    const { id } = req.params;

    const { data, error } = await supabase
      .from('cliente')
      .select(`
        *,
        persona (
          id_persona,
          nombre,
          apellido1,
          apellido2,
          cedula,
          email,
          telefono,
          direccion,
          fecha_nac
        ),
        membresia (
          id_membresia,
          nombre,
          fecha_inicio,
          fecha_fin,
          estado
        )
      `)
      .eq('id_cliente', id)
      .single();

    if (error || !data) {
      return res.status(404).json({
        error: 'Cliente no encontrado'
      });
    }

    data.alertaMembresia = calcularAlertaMembresia(data.membresia);

    res.json(data);

  } catch (error) {

    res.status(500).json({
      error: 'Error interno obteniendo el cliente'
    });

  }

};


// ============================================
// CREAR CLIENTE (registro de una fila en "cliente"
// para una persona que ya existe)
// ============================================
const createClient = async (req, res) => {

  try {

    const {
      id_persona,
      peso,
      altura,
      objetivo
    } = req.body;

    if (!id_persona) {
      return res.status(400).json({
        error: 'id_persona es obligatorio'
      });
    }

    const { data, error } = await supabase
      .from('cliente')
      .insert([
        {
          id_persona,
          peso,
          altura,
          objetivo
        }
      ])
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.status(201).json(data);

  } catch (error) {

    res.status(500).json({
      error: 'Error interno creando el cliente'
    });

  }

};


// ============================================
// ACTUALIZAR CLIENTE
// Actualiza tanto los datos personales (tabla "persona")
// como los datos propios del cliente (tabla "cliente").
// ============================================
const updateClient = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      // datos de "persona"
      nombre,
      apellido1,
      apellido2,
      telefono,
      email,
      direccion,
      fecha_nac,
      // datos de "cliente"
      peso,
      altura,
      objetivo,
      estado_cliente
    } = req.body;

    // ----------------------------------------
    // VALIDACIONES BÁSICAS
    // ----------------------------------------

    if (email !== undefined && email !== '' && !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        error: 'El correo ingresado no es válido'
      });
    }

    if (nombre !== undefined && !String(nombre).trim()) {
      return res.status(400).json({
        error: 'El nombre no puede estar vacío'
      });
    }

    if (
      estado_cliente !== undefined &&
      !['activo', 'inactivo'].includes(estado_cliente)
    ) {
      return res.status(400).json({
        error: 'El estado del cliente no es válido'
      });
    }

    // ----------------------------------------
    // BUSCAR EL CLIENTE PARA OBTENER SU id_persona
    // ----------------------------------------

    const { data: clienteActual, error: clienteActualError } =
      await supabase
        .from('cliente')
        .select('id_persona')
        .eq('id_cliente', id)
        .single();

    if (clienteActualError || !clienteActual) {
      return res.status(404).json({
        error: 'Cliente no encontrado'
      });
    }

    // ----------------------------------------
    // ACTUALIZAR TABLA "persona" (si hay algo que actualizar)
    // ----------------------------------------

    const datosPersona = {};

    if (nombre !== undefined) datosPersona.nombre = nombre;
    if (apellido1 !== undefined) datosPersona.apellido1 = apellido1;
    if (apellido2 !== undefined) datosPersona.apellido2 = apellido2;
    if (telefono !== undefined) datosPersona.telefono = telefono;
    if (email !== undefined) datosPersona.email = email;
    if (direccion !== undefined) datosPersona.direccion = direccion;
    if (fecha_nac !== undefined) datosPersona.fecha_nac = fecha_nac;

    if (Object.keys(datosPersona).length > 0) {

      const { error: personaError } = await supabase
        .from('persona')
        .update(datosPersona)
        .eq('id_persona', clienteActual.id_persona);

      if (personaError) {

        // Email duplicado u otro error de la BD
        return res.status(400).json({
          error:
            personaError.message.includes('duplicate')
              ? 'Ya existe otro usuario con ese correo'
              : personaError.message
        });

      }

    }

    // ----------------------------------------
    // ACTUALIZAR TABLA "cliente"
    // ----------------------------------------

    const datosCliente = {};

    if (peso !== undefined) datosCliente.peso = peso;
    if (altura !== undefined) datosCliente.altura = altura;
    if (objetivo !== undefined) datosCliente.objetivo = objetivo;
    if (estado_cliente !== undefined) datosCliente.estado_cliente = estado_cliente;

    let clienteActualizado = null;

    if (Object.keys(datosCliente).length > 0) {

      const { data, error } = await supabase
        .from('cliente')
        .update(datosCliente)
        .eq('id_cliente', id)
        .select()
        .single();

      if (error) {
        return res.status(500).json({
          error: error.message
        });
      }

      clienteActualizado = data;

    }

    // ----------------------------------------
    // DEVOLVER EL CLIENTE COMPLETO Y ACTUALIZADO
    // ----------------------------------------

    const { data: clienteFinal, error: finalError } = await supabase
      .from('cliente')
      .select(`
        *,
        persona (
          id_persona,
          nombre,
          apellido1,
          apellido2,
          cedula,
          email,
          telefono,
          direccion,
          fecha_nac
        )
      `)
      .eq('id_cliente', id)
      .single();

    if (finalError) {
      return res.status(500).json({
        error: finalError.message
      });
    }

    res.json(clienteFinal || clienteActualizado);

  } catch (error) {

    res.status(500).json({
      error: 'Error interno actualizando el cliente'
    });

  }

};


// ============================================
// ELIMINAR CLIENTE
// ============================================
const deleteClient = async (req, res) => {

  try {

    const { id } = req.params;

    const { data: existente, error: existenteError } = await supabase
      .from('cliente')
      .select('id_cliente')
      .eq('id_cliente', id)
      .single();

    if (existenteError || !existente) {
      return res.status(404).json({
        error: 'Cliente no encontrado'
      });
    }

    const { error } = await supabase
      .from('cliente')
      .delete()
      .eq('id_cliente', id);

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json({
      mensaje: 'Cliente eliminado'
    });

  } catch (error) {

    res.status(500).json({
      error: 'Error interno eliminando el cliente'
    });

  }

};


module.exports = {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient
};
