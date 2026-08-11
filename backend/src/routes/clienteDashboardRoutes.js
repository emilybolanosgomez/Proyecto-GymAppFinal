const express = require('express');
const router = express.Router();

const supabase = require('../config/supabase');
const verifyToken = require('../middlewares/authMiddleware');


// ======================================================
// OBTENER TODA LA INFORMACIÓN DEL CLIENTE LOGUEADO
// ======================================================

router.get('/', verifyToken, async (req, res) => {

  try {

    const userId = req.user.id;

    // --------------------------------------------------
    // 1. BUSCAR CLIENTE RELACIONADO CON EL USUARIO
    // --------------------------------------------------

    const { data: cliente, error: clienteError } = await supabase
      .from('cliente')
      .select(`
        id_cliente,
        id_persona,
        fecha_registro,
        peso,
        altura,
        objetivo,
        estado_cliente,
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
      .eq('id_persona', userId)
      .maybeSingle();


    if (clienteError) {

      console.error('ERROR BUSCANDO CLIENTE:', clienteError);

      return res.status(500).json({
        error: clienteError.message
      });

    }


    if (!cliente) {

      return res.status(404).json({
        error: 'No se encontró un perfil de cliente para este usuario'
      });

    }


    const clienteId = cliente.id_cliente;


    // --------------------------------------------------
    // 2. RUTINAS
    // --------------------------------------------------

    const { data: rutinas, error: rutinasError } = await supabase
      .from('rutina')
      .select(`
        id_rutina,
        nombre,
        objetivo,
        fecha_inicio,
        fecha_fin,
        id_entrenador,
        entrenador (
          persona (
            nombre,
            apellido1,
            apellido2
          )
        ),
        rutina_ejercicio (
          id_rutina_ejercicio,
          series,
          repeticiones,
          peso_kg,
          dia,
          observaciones,
          ejercicio (
            id_ejercicio,
            nombre,
            grupo_muscular,
            video
          )
        )
      `)
      .eq('id_cliente', clienteId)
      .order('fecha_inicio', {
        ascending: false
      });


    if (rutinasError) {

      console.error('ERROR OBTENIENDO RUTINAS:', rutinasError);

    }


    // --------------------------------------------------
    // 3. PAGOS
    // --------------------------------------------------

    const { data: pagos, error: pagosError } = await supabase
      .from('pago')
      .select(`
        id_pago,
        fecha,
        monto,
        metodo_pago,
        estado,
        descripcion
      `)
      .eq('id_cliente', clienteId)
      .order('fecha', {
        ascending: false
      });


    if (pagosError) {

      console.error('ERROR OBTENIENDO PAGOS:', pagosError);

    }


    // --------------------------------------------------
    // 4. ASISTENCIAS
    // --------------------------------------------------

    const { data: asistencias, error: asistenciasError } = await supabase
      .from('asistencia')
      .select(`
        id_asistencia,
        fecha,
        hora_entrada,
        hora_salida
      `)
      .eq('id_cliente', clienteId)
      .order('fecha', {
        ascending: false
      });


    if (asistenciasError) {

      console.error(
        'ERROR OBTENIENDO ASISTENCIAS:',
        asistenciasError
      );

    }


    // --------------------------------------------------
    // 5. PROGRESO
    // --------------------------------------------------

    const { data: progreso, error: progresoError } = await supabase
      .from('progreso')
      .select(`
        id_progreso,
        fecha,
        peso,
        medida_brazo,
        medida_espalda,
        medida_cintura,
        medida_cadera,
        medida_muslo,
        medida_gluteo,
        medida_pantorrilla,
        observaciones
      `)
      .eq('id_cliente', clienteId)
      .order('fecha', {
        ascending: false
      });


    if (progresoError) {

      console.error(
        'ERROR OBTENIENDO PROGRESO:',
        progresoError
      );

    }


    // --------------------------------------------------
    // 6. HISTORIAL
    // --------------------------------------------------

    const historial = [];


    // Historial de pagos

    if (pagos) {

      pagos.forEach(pago => {

        historial.push({
          tipo: 'pago',
          fecha: pago.fecha,
          titulo: 'Pago registrado',
          descripcion:
            pago.descripcion ||
            `Pago de ₡${pago.monto || 0}`,
          estado: pago.estado
        });

      });

    }


    // Historial de asistencias

    if (asistencias) {

      asistencias.forEach(asistencia => {

        historial.push({
          tipo: 'asistencia',
          fecha: asistencia.fecha,
          titulo: 'Asistencia',
          descripcion:
            `Entrada: ${
              asistencia.hora_entrada || '--'
            }`,
          estado: 'Registrada'
        });

      });

    }


    // Historial de progreso

    if (progreso) {

      progreso.forEach(registro => {

        historial.push({
          tipo: 'progreso',
          fecha: registro.fecha,
          titulo: 'Actualización de progreso',
          descripcion:
            registro.peso
              ? `Peso registrado: ${registro.peso} kg`
              : 'Nuevo registro físico',
          estado: 'Registrado'
        });

      });

    }


    // Ordenar historial

    historial.sort((a, b) => {

      return new Date(b.fecha) - new Date(a.fecha);

    });


    // --------------------------------------------------
    // 7. RESPUESTA
    // --------------------------------------------------

    res.json({

      cliente: cliente,

      rutinas: rutinas || [],

      pagos: pagos || [],

      asistencias: asistencias || [],

      progreso: progreso || [],

      historial: historial

    });


  } catch (error) {

    console.error(
      'ERROR DASHBOARD CLIENTE:',
      error
    );

    res.status(500).json({
      error: 'Error interno del servidor'
    });

  }

});


// ======================================================
// ACTUALIZAR DATOS PERSONALES
// ======================================================

router.put('/perfil', verifyToken, async (req, res) => {

  try {

    const userId = req.user.id;

    const {
      nombre,
      apellido1,
      apellido2,
      telefono,
      direccion,
      fecha_nac
    } = req.body;


    const datosActualizar = {};


    if (nombre !== undefined) {
      datosActualizar.nombre = nombre.trim();
    }

    if (apellido1 !== undefined) {
      datosActualizar.apellido1 = apellido1.trim();
    }

    if (apellido2 !== undefined) {
      datosActualizar.apellido2 =
        apellido2.trim();
    }

    if (telefono !== undefined) {
      datosActualizar.telefono =
        telefono.trim();
    }

    if (direccion !== undefined) {
      datosActualizar.direccion =
        direccion.trim();
    }

    if (fecha_nac !== undefined) {
      datosActualizar.fecha_nac =
        fecha_nac || null;
    }


    if (Object.keys(datosActualizar).length === 0) {

      return res.status(400).json({
        error: 'No hay datos para actualizar'
      });

    }


    const { data, error } = await supabase
      .from('persona')
      .update(datosActualizar)
      .eq('id_persona', userId)
      .select(`
        id_persona,
        nombre,
        apellido1,
        apellido2,
        cedula,
        email,
        telefono,
        direccion,
        fecha_nac,
        rol
      `)
      .single();


    if (error) {

      console.error(
        'ERROR ACTUALIZANDO PERFIL:',
        error
      );

      return res.status(500).json({
        error: error.message
      });

    }


    res.json({

      mensaje:
        'Datos actualizados correctamente',

      usuario: data

    });


  } catch (error) {

    console.error(
      'ERROR PERFIL CLIENTE:',
      error
    );

    res.status(500).json({
      error: 'Error interno del servidor'
    });

  }

});


module.exports = router;