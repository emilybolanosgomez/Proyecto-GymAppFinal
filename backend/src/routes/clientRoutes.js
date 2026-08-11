const express = require('express');
const router = express.Router();

const supabase = require('../config/supabase');
const verifyToken = require('../middlewares/authMiddleware');

const {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient
} = require('../controllers/clientController');


// ============================================
// STATS
// IMPORTANTE: ANTES DE /:id
// ============================================

router.get('/stats', verifyToken, async (req, res) => {

  try {

    const { data: clientes, error } = await supabase
      .from('cliente')
      .select('id_cliente, estado_cliente');


    if (error) {

      return res.status(500).json({
        error: error.message
      });

    }


    const totalClientes =
      clientes?.length || 0;


    const clientesActivos =
      clientes?.filter(
        cliente =>
          cliente.estado_cliente === 'activo'
      ).length || 0;


    const clientesInactivos =
      totalClientes - clientesActivos;


    res.json({
      totalClientes,
      clientesActivos,
      clientesInactivos
    });


  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: 'Error obteniendo estadísticas'
    });

  }

});


// ============================================
// CLIENTES
// ============================================


// OBTENER
router.get(
  '/select',
  verifyToken,
  async (req, res) => {
    try {
      const { data, error } = await supabase
        .from('cliente')
        .select(`
          id_cliente,
          id_persona,
          persona (
            nombre,
            apellido1,
            apellido2
          )
        `)
        .order('id_cliente', { ascending: true });

      if (error) {
        console.error('Error obteniendo clientes para selección:', error);
        return res.status(500).json({ error: error.message });
      }

      res.json(data || []);
    } catch (error) {
      console.error('Error interno obteniendo clientes para selección:', error);
      res.status(500).json({ error: 'Error obteniendo clientes' });
    }
  }
);

router.get(
  '/',
  verifyToken,
  getClients
);


// OBTENER UNO (para el modal de edición)
router.get(
  '/:id',
  verifyToken,
  getClientById
);


// CREAR
router.post(
  '/',
  verifyToken,
  createClient
);


// ACTUALIZAR
router.put(
  '/:id',
  verifyToken,
  updateClient
);


// ELIMINAR
router.delete(
  '/:id',
  verifyToken,
  deleteClient
);


module.exports = router;