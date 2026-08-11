const express = require('express');
const router = express.Router();

const verifyToken = require('../middlewares/authMiddleware');
const supabase = require('../config/supabase');



// OBTENER RUTINAS DEL CLIENTE LOGUEADO
router.get('/', verifyToken, async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('rutina')
      .select(`
        *,
        cliente (
          persona (
            nombre,
            apellido1,
            apellido2
          )
        ),
        entrenador (
          persona (
            nombre,
            apellido1,
            apellido2
          )
        ),
        rutina_ejercicio (
          *,
          ejercicio (
            nombre,
            grupo_muscular,
            video
          )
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



// CREAR RUTINA 
router.post('/', async (req, res) => {

  try {

    const {
      id_cliente,
      id_entrenador,
      nombre,
      objetivo,
      fecha_inicio,
      fecha_fin
    } = req.body;

    const { data, error } = await supabase
      .from('rutina')
      .insert([{
        id_cliente,
        id_entrenador,
        nombre,
        objetivo,
        fecha_inicio,
        fecha_fin
      }])
      .select();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.status(201).json(data[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});



// AGREGAR EJERCICIO 
router.post('/ejercicio', async (req, res) => {

  try {

    const {
      id_rutina,
      id_ejercicio,
      series,
      repeticiones,
      peso_kg,
      dia,
      observaciones
    } = req.body;

    const { data, error } = await supabase
      .from('rutina_ejercicio')
      .insert([{
        id_rutina,
        id_ejercicio,
        series,
        repeticiones,
        peso_kg,
        dia,
        observaciones
      }])
      .select();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.status(201).json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});



// EJERCICIOS 
router.get('/ejercicios', async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('ejercicio')
      .select('*')
      .order('nombre');

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});


module.exports = router;