const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');
const verifyToken = require('../middlewares/authMiddleware');

// LOGIN
router.post('/login', async (req, res) => {

  try {

    const { email, clave } = req.body;

    if (!email || !clave) {
      return res.status(400).json({
        error: 'Debes ingresar correo y contraseña'
      });
    }


    // BUSCAR PERSONA
    const { data, error } = await supabase
      .from('persona')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !data) {

      return res.status(401).json({
        error: 'Usuario no encontrado'
      });

    }


    // VALIDAR CLAVE
    const passwordCorrecta =
      await bcrypt.compare(clave, data.clave);

    if (!passwordCorrecta) {

      return res.status(401).json({
        error: 'Clave incorrecta'
      });

    }


    // TOKEN
    const token = jwt.sign(

      {

        id: data.id_persona,

        rol: data.rol

      },

      process.env.JWT_SECRET,

      {

        expiresIn: '8h'

      }

    );


    // RESPUESTA
    res.json({

      token,

      usuario: {

        id: data.id_persona,

        nombre: data.nombre,

        apellido1: data.apellido1,

        rol: data.rol,

        email: data.email

      }

    });

  } catch (err) {

    res.status(500).json({

      error: err.message

    });

  }

});



// REGISTER
router.post('/register', async (req, res) => {

  try {

    const {

      nombre,
      apellido1,
      apellido2,
      cedula,
      telefono,
      email,
      direccion,
      fecha_nac,
      clave,
      rol,
      especialidad

    } = req.body;


    // ============================================
    // VALIDACIONES
    // ============================================

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const CEDULA_REGEX = /^\d{9,12}$/;

    if (!nombre || !String(nombre).trim()) {
      return res.status(400).json({
        error: 'El nombre es obligatorio'
      });
    }

    if (!apellido1 || !String(apellido1).trim()) {
      return res.status(400).json({
        error: 'El primer apellido es obligatorio'
      });
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        error: 'Ingresa un correo electrónico válido'
      });
    }

    if (!cedula || !CEDULA_REGEX.test(String(cedula))) {
      return res.status(400).json({
        error: 'La cédula debe tener entre 9 y 12 dígitos'
      });
    }

    if (!clave || clave.length < 8) {
      return res.status(400).json({
        error: 'La contraseña debe tener al menos 8 caracteres'
      });
    }

    if (!['cliente', 'entrenador', 'admin'].includes(rol)) {
      return res.status(400).json({
        error: 'El rol indicado no es válido'
      });
    }


    // ============================================
    // EVITAR CORREO Y CÉDULA DUPLICADOS
    // ============================================

    const { data: existente } = await supabase
      .from('persona')
      .select('id_persona, email, cedula')
      .or(`email.eq.${email},cedula.eq.${cedula}`)
      .maybeSingle();

    if (existente) {

      const mensaje =
        existente.email === email
          ? 'Ya existe un usuario registrado con ese correo'
          : 'Ya existe un usuario registrado con esa cédula';

      return res.status(400).json({
        error: mensaje
      });

    }


    // ENCRIPTAR CLAVE
    const hashedPassword =
      await bcrypt.hash(clave, 10);



    // CREAR PERSONA
    const { data: personaData, error: personaError }
      = await supabase
        .from('persona')
        .insert([{

          nombre,
          apellido1,
          apellido2,
          cedula,
          telefono,
          email,
          direccion,
          fecha_nac,

          clave: hashedPassword,

          rol

        }])
        .select()
        .single();

    if (personaError) {

      const duplicado =
        personaError.message &&
        personaError.message.toLowerCase().includes('duplicate');

      return res.status(duplicado ? 400 : 500).json({
        error: duplicado
          ? 'Ya existe un usuario registrado con ese correo o cédula'
          : personaError.message
      });

    }


    // CLIENTE

    if (rol === 'cliente') {

      await supabase
        .from('cliente')
        .insert([{

          id_persona:
            personaData.id_persona

        }]);

    }



    // ENTRENADOR
    if (rol === 'entrenador') {

      await supabase
        .from('entrenador')
        .insert([{

          id_persona:
            personaData.id_persona,

          especialidad

        }]);

    }


    // TOKEN
    const token = jwt.sign(

      {

        id: personaData.id_persona,

        rol: personaData.rol

      },

      process.env.JWT_SECRET,

      {

        expiresIn: '8h'

      }

    );



    // RESPUESTA
    res.status(201).json({

      token,

      usuario: {

        id: personaData.id_persona,

        nombre: personaData.nombre,

        rol: personaData.rol,

        email: personaData.email

      }

    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});

router.put('/cambiar-password', verifyToken, async (req, res) => {

  try {

    const { claveActual, nuevaClave } = req.body;


    // ============================================
    // VALIDAR DATOS
    // ============================================

    if (!claveActual || !nuevaClave) {

      return res.status(400).json({
        error: 'Debes proporcionar la contraseña actual y la nueva contraseña'
      });

    }


    // ============================================
    // VALIDAR LONGITUD
    // ============================================

    if (nuevaClave.length < 8) {

      return res.status(400).json({
        error: 'La nueva contraseña debe tener al menos 8 caracteres'
      });

    }


    // ============================================
    // OBTENER USUARIO
    // ============================================

    console.log(
      'Usuario a actualizar:',
      req.user.id
    );


    const { data: usuario, error: usuarioError } =
      await supabase
        .from('persona')
        .select('id_persona, clave')
        .eq('id_persona', req.user.id)
        .maybeSingle();


    console.log(
      'USUARIO EN SUPABASE:',
      usuario
    );


    console.log(
      'ERROR SUPABASE:',
      usuarioError
    );


    // ============================================
    // VALIDAR USUARIO
    // ============================================

    if (usuarioError) {

      return res.status(500).json({
        error: usuarioError.message
      });

    }


    if (!usuario) {

      return res.status(404).json({
        error: 'Usuario no encontrado'
      });

    }


    // ============================================
    // COMPROBAR CONTRASEÑA ACTUAL
    // ============================================

    const claveCorrecta =
      await bcrypt.compare(
        claveActual,
        usuario.clave
      );


    if (!claveCorrecta) {

      return res.status(401).json({
        error: 'La contraseña actual es incorrecta'
      });

    }


    // ============================================
    // EVITAR MISMA CONTRASEÑA
    // ============================================

    const mismaClave =
      await bcrypt.compare(
        nuevaClave,
        usuario.clave
      );


    if (mismaClave) {

      return res.status(400).json({
        error: 'La nueva contraseña debe ser diferente a la actual'
      });

    }


    // ============================================
    // GENERAR NUEVO HASH
    // ============================================

    const nuevaClaveHash =
      await bcrypt.hash(
        nuevaClave,
        10
      );


    console.log(
      'Nuevo hash generado:',
      nuevaClaveHash
    );


    // ============================================
    // ACTUALIZAR CONTRASEÑA
    // ============================================

    const { error: updateError } =
      await supabase
        .from('persona')
        .update({
          clave: nuevaClaveHash
        })
        .eq(
          'id_persona',
          req.user.id
        );


    // ============================================
    // ERROR DE ACTUALIZACIÓN
    // ============================================

    if (updateError) {

      console.error(
        'ERROR ACTUALIZANDO CONTRASEÑA:',
        updateError
      );

      return res.status(500).json({
        error: updateError.message
      });

    }


    // ============================================
    // ÉXITO
    // ============================================

    console.log(
      'CONTRASEÑA ACTUALIZADA CORRECTAMENTE'
    );


    res.json({
      mensaje: 'Contraseña actualizada correctamente'
    });


  } catch (error) {

    console.error(
      'ERROR CAMBIANDO CONTRASEÑA:',
      error
    );


    res.status(500).json({
      error: 'Error interno del servidor'
    });

  }

});


module.exports = router;