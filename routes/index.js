var express = require('express');
var router = express.Router();
const { Proyecto_daw } = require('../models');

// Crear nuevo proyecto
router.post('/proyectos', async (req, res) => {
  try {
    const { grupo, titulo, calificacion } = req.body;
    const nuevo = await Proyecto_daw.create({ grupo, titulo, calificacion });
    res.json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Consultar por ID
router.get('/proyectos/:id', async (req, res) => {
  try {
    const proyecto = await Proyecto_daw.findByPk(req.params.id);
    if (!proyecto) return res.status(404).json({ error: 'No encontrado' });
    res.json(proyecto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener todos los proyectos
router.get('/proyectos', async (req, res) => {
  try {
    const proyectos = await Proyecto_daw.findAll();
    res.json(proyectos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener todos los proyectos
router.get('/proyectos', async (req, res) => {
  try {
    const proyectos = await Proyecto_daw.findAll();
    res.json(proyectos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
