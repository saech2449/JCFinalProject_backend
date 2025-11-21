// backend/models/Review.js
const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
    // Referencia al juego al que pertenece esta reseña.
    // Usamos ObjectId para apuntar al ID de la colección 'Juego'.
    juego: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Juego', // 'Juego' es el nombre que le diste a tu modelo de juego
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5, // Calificación de 1 a 5
    },
    comment: {
        type: String,
        required: true,
        trim: true,
    },
    // Opcional: podrías añadir un campo para el usuario que la escribió
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Review', ReviewSchema);