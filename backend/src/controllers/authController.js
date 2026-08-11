const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');
const generateToken = require('../utils/generateToken');



// REGISTRO
const register = async (req, res) => {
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
      rol
    } = req.body;

    // Validar si ya existe
    const { data: existingUser } = await supabase
      .from('persona')
      .select('*')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({
        error: 'El usuario ya existe'
      });
    }

    // Hash contraseña
    const hashedPassword = await bcrypt.hash(clave, 10);

    // Insertar usuario
    const { data, error } = await supabase
      .from('persona')
      .insert([
        {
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
        }
      ])
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    // Generar token
    const token = generateToken(data);


    // SI ES CLIENTE -> crear tabla cliente
    if (rol === 'cliente') {

      const { error: clientError } = await supabase
        .from('cliente')
        .insert([
          {
            id_persona: data.id_persona
          }
        ]);

      if (clientError) {

        return res.status(500).json({
          error: clientError.message
        });

      }

    }


    res.status(201).json({
      mensaje: 'Usuario registrado correctamente',
      token,
      usuario: data
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
};



// LOGIN
const login = async (req, res) => {
  try {
    const { email, clave } = req.body;

    // Buscar usuario
    const { data: user, error } = await supabase
      .from('persona')
      .select('*')
      .eq('email', email)
      .single();

    if (!user || error) {
      return res.status(401).json({
        error: 'Credenciales incorrectas'
      });
    }

    // Comparar contraseña
    const validPassword = await bcrypt.compare(
      clave,
      user.clave
    );

    if (!validPassword) {
      return res.status(401).json({
        error: 'Credenciales incorrectas'
      });
    }

    // Token
    const token = generateToken(user);

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id: user.id_persona,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol
      }
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
};

module.exports = {
  register,
  login
};