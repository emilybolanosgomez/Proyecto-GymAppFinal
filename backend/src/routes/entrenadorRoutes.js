const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');



// OBTENER ENTRENADORES
router.get('/', async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('entrenador')
      .select(`
        *,
        persona (
          *
        )
      `);

    if (error) {
      return res.status(500).json({
        error: error.message
      });
    }

    res.json(data);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});



// CREAR ENTRENADOR
router.post('/', async (req, res) => {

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

      especialidad

    } = req.body;



    // CREAR PERSONA
    const { data: personaData, error: personaError }
      = await supabase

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
          clave,
          rol: 'entrenador'
        }
      ])

      .select()

      .single();


    if (personaError) {

      return res.status(500).json({
        error: personaError.message
      });

    }


    // CREAR ENTRENADOR
    const { data, error } = await supabase

      .from('entrenador')

      .insert([
        {
          id_persona: personaData.id_persona,
          especialidad
        }
      ])

      .select();


    if (error) {

      return res.status(500).json({
        error: error.message
      });

    }

    res.status(201).json(data);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});



// ELIMINAR ENTRENADOR
router.delete('/:id', async (req, res) => {

  try {

    const id = req.params.id;


    // BUSCAR ENTRENADOR
    const { data: entrenador, error: searchError }
      = await supabase

      .from('entrenador')

      .select('*')

      .eq('id_entrenador', id)

      .single();


    if (searchError) {

      return res.status(404).json({
        error: 'Entrenador no encontrado'
      });

    }



    // ELIMINAR ENTRENADOR
    const { error: entrenadorError }
      = await supabase

      .from('entrenador')

      .delete()

      .eq('id_entrenador', id);


    if (entrenadorError) {

      return res.status(500).json({
        error: entrenadorError.message
      });

    }


    // ELIMINAR PERSONA
    const { error: personaError }
      = await supabase

      .from('persona')

      .delete()

      .eq('id_persona', entrenador.id_persona);


    if (personaError) {

      return res.status(500).json({
        error: personaError.message
      });

    }


    res.json({
      mensaje: 'Entrenador eliminado'
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


// EDITAR ENTRENADOR

router.put('/:id', async (req, res) => {

  try {

    const id = req.params.id;

    const {
      nombre,
      apellido1,
      apellido2,
      telefono,
      email,
      direccion,
      fecha_nac,
      especialidad
    } = req.body;

    // Buscar entrenador
    const { data: entrenador, error: searchError } =
      await supabase
        .from('entrenador')
        .select('*')
        .eq('id_entrenador', id)
        .single();

    if (searchError) {
      return res.status(404).json({
        error: 'Entrenador no encontrado'
      });
    }

    // Actualizar persona
    const { error: personaError } =
      await supabase
        .from('persona')
        .update({
          nombre,
          apellido1,
          apellido2,
          telefono,
          email,
          direccion,
          fecha_nac
        })
        .eq('id_persona', entrenador.id_persona);

    if (personaError) {
      return res.status(500).json({
        error: personaError.message
      });
    }

    // Actualizar entrenador
    const { error: entrenadorError } =
      await supabase
        .from('entrenador')
        .update({
          especialidad
        })
        .eq('id_entrenador', id);

    if (entrenadorError) {
      return res.status(500).json({
        error: entrenadorError.message
      });
    }

    res.json({
      mensaje: 'Entrenador actualizado'
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


module.exports = router;