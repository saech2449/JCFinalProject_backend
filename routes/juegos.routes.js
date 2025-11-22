// backend/routes/juegos.routes.js

const express = require('express');
const router = express.Router();
const Juego = require('../models/juego'); 

// 1. OBTENER TODOS LOS JUEGOS (READ ALL) - GET /api/juegos
router.get('/', async (req, res) => {
  try {
    // Busca y devuelve todos los juegos, ordenados por los más recientes primero.
    const juegos = await Juego.find().sort({ createdAt: -1 }); 
    res.json(juegos);
  } catch (error) {
    console.error("Error al obtener los juegos:", error);
    res.status(500).json({ message: 'Error al obtener los juegos', error: error.message });
  }
});

// 2. OBTENER UN JUEGO POR ID (READ ONE) - GET /api/juegos/:id
router.get('/:id', async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id);
    if (!juego) {
      return res.status(404).json({ message: 'Juego no encontrado' });
    }
    res.json(juego);
  } catch (error) {
    // Maneja errores de formato de ID (CastError) o errores internos
    console.error("Error al obtener el juego por ID:", error);
    res.status(500).json({ message: 'Error al obtener el juego', error: error.message });
  }
});


// 3. CREAR UN NUEVO JUEGO (CREATE) - POST /api/juegos
router.post('/', async (req, res) => {
  try {
    // req.body contiene los datos del juego (title, platform, hoursPlayed, imageUrl, etc.)
    // La conversión de 'platform' a array (separada por comas) debe manejarse en el frontend, 
    // o aquí si se desea añadir un middleware de pre-procesamiento.
    const newGame = new Juego(req.body); 
    const savedGame = await newGame.save(); 
    res.status(201).json(savedGame); // Código 201: Creado con éxito
  } catch (error) {
    console.error("Error al crear el juego:", error);
    res.status(400).json({ message: 'Error al crear el juego. Datos inválidos.', error: error.message });
  }
});

// 4. ACTUALIZAR UN JUEGO (UPDATE) - PUT /api/juegos/:id
router.put('/:id', async (req, res) => {
  try {
    // { new: true } devuelve el documento actualizado
    // { runValidators: true } asegura que las validaciones del esquema se ejecuten
    const updatedGame = await Juego.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } 
    );
    if (!updatedGame) {
      return res.status(404).json({ message: 'Juego no encontrado para actualizar' });
    }
    res.json(updatedGame);
  } catch (error) {
    console.error("Error al actualizar el juego:", error);
    res.status(400).json({ message: 'Error al actualizar el juego', error: error.message });
  }
});

// 5. ELIMINAR UN JUEGO (DELETE) - DELETE /api/juegos/:id
router.delete('/:id', async (req, res) => {
  try {
    // Usamos findByIdAndDelete para eliminar el documento
    const deletedGame = await Juego.findByIdAndDelete(req.params.id);
    
    if (!deletedGame) {
      return res.status(404).json({ message: 'Juego no encontrado para eliminar' });
    }
    
    // Devolvemos una respuesta 200 (OK) con un mensaje de éxito
    res.json({ message: 'Juego eliminado con éxito', deletedId: req.params.id });
  } catch (error) {
    console.error("Error al eliminar el juego:", error);
    res.status(500).json({ message: 'Error al eliminar el juego', error: error.message });
  }
});


module.exports = router;