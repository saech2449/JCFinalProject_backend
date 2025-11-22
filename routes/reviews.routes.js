// backend/routes/reviews.routes.js
const express = require('express');
const router = express.Router();
const Review = require('../models/review'); // Requerimos el modelo de Reseña
const Juego = require('../models/juego');   // Requerimos el modelo de Juego
const mongoose = require('mongoose'); // Necesario para validar IDs y agregación

// RUTA POST: Crear una nueva reseña
// Endpoint: /api/reviews
router.post('/', async (req, res) => {
    try {
        const { juego, rating, comment, user } = req.body;

        if (!juego || !rating || !comment) {
            return res.status(400).json({ message: 'Faltan campos requeridos (juego, rating, comment).' });
        }
        
        if (!mongoose.Types.ObjectId.isValid(juego)) {
            return res.status(400).json({ message: 'ID de juego inválido.' });
        }

        const newReview = new Review({
            juego,
            rating,
            comment,
            user: user || 'Anónimo', 
        });

        const savedReview = await newReview.save();
        res.status(201).json(savedReview);

    } catch (error) {
        console.error('Error al crear reseña:', error);
        res.status(500).json({ message: 'Error interno del servidor al crear reseña.', details: error.message });
    }
});


// RUTA GET: Obtener todas las reseñas para un juego específico
// Endpoint: /api/reviews/:juegoId
router.get('/:juegoId', async (req, res) => {
    try {
        const { juegoId } = req.params; 
        
        if (!mongoose.Types.ObjectId.isValid(juegoId)) {
            return res.status(400).json({ message: 'ID de juego inválido.' });
        }

        const reviews = await Review.find({ juego: juegoId }) 
            .sort({ createdAt: -1 });
            
        res.status(200).json(reviews);

    } catch (error) {
        console.error('Error al obtener reseñas:', error);
        res.status(500).json({ message: 'Error interno del servidor al obtener reseñas.', details: error.message });
    }
});


// RUTA GET: Obtener la calificación promedio y el conteo de reseñas
// Endpoint: /api/reviews/average/:juegoId
router.get('/average/:juegoId', async (req, res) => {
    try {
        const { juegoId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(juegoId)) {
            return res.status(400).json({ message: 'ID de juego inválido.' });
        }

        const result = await Review.aggregate([
            { $match: { juego: new mongoose.Types.ObjectId(juegoId) } },
            {
                $group: {
                    _id: null,
                    averageRating: { $avg: '$rating' },
                    reviewCount: { $sum: 1 }
                }
            }
        ]);

        if (result.length > 0) {
            const { averageRating, reviewCount } = result[0];
            res.json({
                averageRating: parseFloat(averageRating).toFixed(1),
                reviewCount: reviewCount
            });
        } else {
            res.json({ averageRating: null, reviewCount: 0 });
        }

    } catch (error) {
        console.error('Error al obtener calificación promedio:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
});


// 🚨 NUEVA RUTA PUT: Actualizar una reseña existente
// Endpoint: /api/reviews/:id
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { rating, comment, user } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'ID de reseña inválido.' });
        }

        const updatedReview = await Review.findByIdAndUpdate(
            id,
            { rating, comment, user: user || 'Anónimo' }, 
            { new: true, runValidators: true } 
        );

        if (!updatedReview) {
            return res.status(404).json({ message: 'Reseña no encontrada.' });
        }

        res.json(updatedReview);

    } catch (error) {
        console.error('Error al actualizar reseña:', error);
        res.status(500).json({ message: 'Error interno del servidor al actualizar reseña.', details: error.message });
    }
});


// 🚨 NUEVA RUTA DELETE: Eliminar una reseña
// Endpoint: /api/reviews/:id
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'ID de reseña inválido.' });
        }

        const deletedReview = await Review.findByIdAndDelete(id);

        if (!deletedReview) {
            return res.status(404).json({ message: 'Reseña no encontrada.' });
        }

        res.json({ message: 'Reseña eliminada con éxito.', id: deletedReview._id });

    } catch (error) {
        console.error('Error al eliminar reseña:', error);
        res.status(500).json({ message: 'Error interno del servidor al eliminar reseña.', details: error.message });
    }
});

module.exports = router;
