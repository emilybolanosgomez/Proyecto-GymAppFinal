const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');



// OBTENER EJERCICIOS
router.get('/', async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('ejercicio')
      .select('*')
      .order('nombre');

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



// CREAR EJERCICIO
router.post('/', async (req, res) => {

  try {

    const {
      nombre,
      descripcion,
      grupo_muscular,
      video
    } = req.body;

    const { data, error } = await supabase
      .from('ejercicio')
      .insert([{
        nombre,
        descripcion,
        grupo_muscular,
        video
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