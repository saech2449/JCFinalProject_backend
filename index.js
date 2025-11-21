// index.js

// 1. Importar librerías
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path'); // <-- Importar 'path' es CRÍTICO

// Cargar las variables del archivo .env
dotenv.config();

// --- Diagnóstico de Rutas de Búsqueda de Express ---
console.log('1. DIRECTORIO DE INDEX.JS (__dirname):', __dirname);
// ----------------------------------------------------

// Importar rutas
const juegoRoutes = require('./routes/juegos.routes');
const reviewRoutes = require('./routes/reviews.routes'); 
const uploadRoutes = require('./routes/upload.routes');

// 2. Configuración de Express
const app = express();
const PORT = process.env.PORT || 3000; 

// Middlewares
app.use(cors()); 
app.use(express.json()); 

// 🚨 CORRECCIÓN Y RUTA MÁS ROBUSTA PARA SERVIR ARCHIVOS ESTÁTICOS 🚨
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Diagnóstico de Rutas de Búsqueda de Express ---
console.log('2. RUTA ESTÁTICA COMPLETA DE EXPRESS (BÚSQUEDA):', path.join(__dirname, 'uploads'));
// ----------------------------------------------------


// 5. Montar las rutas (Endpoints)
app.use('/api/juegos', juegoRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/upload', uploadRoutes); // Ruta para subida de archivos

// 3. Conexión a MongoDB
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Conectado a MongoDB Atlas');

    // 4. Iniciar el servidor SOLO si la conexión a DB es exitosa
    app.listen(PORT, () => {
      console.log(`🚀 Servidor Express corriendo en el puerto ${PORT}`);
      console.log(`Ruta de prueba: http://localhost:${PORT}/`);
    });
  })
  .catch(err => {
    console.error('❌ Error de conexión a la base de datos:', err);
  });
  