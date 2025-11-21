// backend/routes/juegos.routes.js
const express = require('express');
const router = express.Router();
// 🚨 CORRECCIÓN/VERIFICACIÓN: Usa 'juego' si tu archivo es 'juego.js'
const Juego = require('../models/juego'); 

// 1. OBTENER TODOS LOS JUEGOS (READ ALL) - GET /api/juegos
router.get('/', async (req, res) => {
  try {
    const juegos = await Juego.find(); 
    res.json(juegos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los juegos', error });
  }
});

// 2. CREAR UN NUEVO JUEGO (CREATE) - POST /api/juegos
router.post('/', async (req, res) => {
  try {
    const newGame = new Juego(req.body); 
    const savedGame = await newGame.save(); 
    res.status(201).json(savedGame); // Código 201: Creado con éxito
  } catch (error) {
    res.status(400).json({ message: 'Error al crear el juego. Datos inválidos.', error });
  }
});

// 3. ACTUALIZAR UN JUEGO (UPDATE) - PUT /api/juegos/:id
router.put('/:id', async (req, res) => {
  try {
    const updatedGame = await Juego.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } 
    );
    if (!updatedGame) {
      return res.status(404).json({ message: 'Juego no encontrado' });
    }
    res.json(updatedGame);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar el juego', error });
  }
});

// 4. ELIMINAR UN JUEGO (DELETE) - DELETE /api/juegos/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedGame = await Juego.findByIdAndDelete(req.params.id);
    if (!deletedGame) {
      return res.status(404).json({ message: 'Juego no encontrado' });
    }
    res.json({ message: 'Juego eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el juego', error });
  }
});

module.exports = router;
