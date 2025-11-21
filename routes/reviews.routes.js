// backend/routes/reviews.routes.js (CÓDIGO CORREGIDO)
const express = require('express');
const router = express.Router();
const Review = require('../models/review'); // Usa minúscula si tu archivo es review.js
const Juego = require('../models/juego'); // Asume que tu modelo de juego es 'Game.js'

// RUTA POST: Crear una nueva reseña para un juego
router.post('/', async (req, res) => {
    try {
        const { juego, rating, comment } = req.body;

        // 1. Verificar si el juego existe antes de crear la reseña
        const juegoExistente = await Juego.findById(juego);
        if (!juegoExistente) {
            return res.status(404).json({ message: 'Juego no encontrado para la reseña.' });
        }

        // 2. Crear la nueva reseña
        const newReview = new Review({ juego, rating, comment });
        await newReview.save();

        res.status(201).json(newReview);
    } catch (error) {
        // MUY IMPORTANTE: Devolvemos el error detallado para diagnosticar problemas de Mongoose
        res.status(500).json({ 
            message: 'Error al crear la reseña', 
            error: error.message 
        });
    }
});

// RUTA GET: Obtener todas las reseñas para un juego específico
// Endpoint: /api/reviews/:juegoId
router.get('/:juegoId', async (req, res) => {
    try {
        // Desestructuración explícita para evitar ReferenceError
        const { juegoId } = req.params; 

        const reviews = await Review.find({ juego: juegoId }) 
            .sort({ createdAt: -1 }); // Las más recientes primero
            
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ 
            message: 'Error al obtener las reseñas', 
            error: error.message 
        });
    }
});

module.exports = router;