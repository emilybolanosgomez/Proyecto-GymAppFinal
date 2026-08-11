const express = require('express');

const router = express.Router();

const supabase = require('../config/supabase');



// OBTENER PROGRESO
router.get('/', async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('progreso')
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


// CREAR PROGRESO
router.post('/', async (req, res) => {

  try {

    const {
      id_cliente,
      peso,
      medida_brazo,
      medida_espalda,
      medida_cintura,
      medida_cadera,
      medida_muslo,
      medida_gluteo,
      medida_pantorrilla,
      observaciones
    } = req.body;

    const { data, error } = await supabase
      .from('progreso')
      .insert([{
        id_cliente,
        peso,
        medida_brazo,
        medida_espalda,
        medida_cintura,
        medida_cadera,
        medida_muslo,
        medida_gluteo,
        medida_pantorrilla,
        observaciones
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


module.exports = router;