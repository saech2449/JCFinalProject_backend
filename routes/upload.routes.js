// backend/routes/upload.routes.js (VERSIÓN DEFINITIVA Y SIMPLIFICADA)

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// 🚨 1. CONFIGURACIÓN DE GUARDADO (STORAGE) 🚨
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // process.cwd() obtiene la carpeta raíz del servidor (donde ejecutas node index.js).
        // Esto funciona perfectamente si el proyecto no está en OneDrive.
        const uploadPath = path.join(process.cwd(), 'uploads');
        
        // La carpeta donde se guardarán las imágenes
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Nombre del archivo: fecha actual + extensión original
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// 🚨 2. CONFIGURACIÓN DE MULTER (UPLOAD) 🚨
// NOTA: ELIMINAMOS fileFilter por si causaba el error 0KB.
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 1024 * 1024 * 10 } // Límite de 10MB
});

// 3. RUTA POST: Para subir una sola imagen
router.post('/image', upload.single('image'), (req, res) => {
    if (!req.file) {
        // Error de límite de archivo o de subida.
        return res.status(400).json({ 
            message: 'No se subió ningún archivo, es demasiado grande (Máx. 10MB) o hubo un error de escritura.' 
        });
    }

    // Devuelve la URL relativa /uploads/nombre.png
    res.status(200).json({ imageUrl: `/uploads/${req.file.filename}` });
});

module.exports = router;