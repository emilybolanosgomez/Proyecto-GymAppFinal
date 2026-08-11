const express = require('express');

const router = express.Router();

const supabase = require('../config/supabase');


// OBTENER ASISTENCIAS  
router.get('/', async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('asistencia')
      .select(`
        *,
        cliente (
          persona (
            nombre,
            apellido1,
            apellido2
          )
        )
      `)
      .order('fecha', { ascending: false });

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



// CREAR ASISTENCIA
router.post('/', async (req, res) => {

  try {

    const { id_cliente } = req.body;

    const { data, error } = await supabase
      .from('asistencia')
      .insert([{
        id_cliente
      }])
      .select();

    if (error) {

      return res.status(500).json({
        error: error.message
      });

    }

    res.status(201).json(data[0]);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});



// MARCAR SALIDA
router.put('/:id', async (req, res) => {

  try {

    const hora_salida =
      new Date().toLocaleTimeString('es-CR', {
        hour12: false
      });

    const { data, error } = await supabase
      .from('asistencia')
      .update({
        hora_salida
      })
      .eq('id_asistencia', req.params.id)
      .select();

    if (error) {

      return res.status(500).json({
        error: error.message
      });

    }

    res.json(data[0]);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});


module.exports = router;