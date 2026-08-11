const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');



// OBTENER PAGOS
router.get('/', async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('pago')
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


// CREAR PAGO
router.post('/', async (req, res) => {

  try {

    const {
      id_cliente,
      monto,
      metodo_pago,
      estado,
      descripcion
    } = req.body;

    const { data, error } = await supabase
      .from('pago')
      .insert([{
        id_cliente,
        monto,
        metodo_pago,
        estado,
        descripcion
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



// ACTUALIZAR ESTADO
router.put('/:id', async (req, res) => {

  try {

    const { estado } = req.body;

    const { data, error } = await supabase
      .from('pago')
      .update({
        estado
      })
      .eq('id_pago', req.params.id)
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