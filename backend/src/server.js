const express = require('express');
const cors = require('cors');
require('dotenv').config();

// ROUTES
const authRoutes = require('./routes/authRoutes');
const clientRoutes = require('./routes/clientRoutes');
const clienteDashboardRoutes = require('./routes/clienteDashboardRoutes');
const rutinaRoutes = require('./routes/rutinaRoutes');
const entrenadorRoutes = require('./routes/entrenadorRoutes');
const ejerciciosRoutes = require('./routes/ejerciciosRoutes');
const asistenciasRoutes = require('./routes/asistenciasRoutes');
const pagosRoutes = require('./routes/pagosRoutes');
const progresoRoutes = require('./routes/progresoRoutes');
const membresiaRoutes = require('./routes/membresiaRoutes');

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

//Servir frontend
const path = require('path');

app.use(
  '/frontend',
  express.static(path.join(__dirname, '../../frontend'))
);

// RUTAS API
app.use('/api/auth', authRoutes);
app.use('/api/clientes', clientRoutes);
app.use('/api/cliente-dashboard', clienteDashboardRoutes);
app.use('/api/rutinas', rutinaRoutes);
app.use('/api/entrenadores', entrenadorRoutes);
app.use('/api/ejercicio', ejerciciosRoutes);
app.use('/api/asistencias', asistenciasRoutes);
app.use('/api/pagos', pagosRoutes);
app.use('/api/progreso', progresoRoutes);
app.use('/api/membresias', membresiaRoutes);

// RUTA PRINCIPAL
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API GymApp funcionando correctamente ✅'
  });
});

// PUERTO
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});