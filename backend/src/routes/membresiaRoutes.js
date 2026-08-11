const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

/* CREAR MEMBRESÍA*/
router.post('/', async (req, res) => {

  const {
    id_cliente,
    nombre,
    tipo,
    descripcion,
    duracion,
    fecha_inicio,
    fecha_fin,
    precio
  } = req.body;

  const { data, error } = await supabase
    .from('membresia')
    .insert([{
      id_cliente,
      nombre,
      tipo,
      descripcion,
      duracion,
      fecha_inicio,
      fecha_fin,
      precio,
      estado: 'activa'
    }]);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json({ mensaje: 'Membresía creada', data });
});

/*OBTENER TODAS */
router.get('/', async (req, res) => {

  const { data, error } = await supabase
    .from('membresia')
   .select(`
  *,
  cliente (
    persona (
      nombre,
      apellido1,
      apellido2
    )
  )
`);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);

});

module.exports = router;