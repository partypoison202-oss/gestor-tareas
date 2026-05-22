import express from 'express';
import Tarea from '../models/Tarea.js';
import { verificarToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verificarToken);

// 1. Obtener tareas
router.get('/', async (req, res) => {
  try {
    const tareas = await Tarea.find({
      $or: [{ usuario: req.user.id }, { asignadoA: req.user.id }]
    })
    .populate('usuario', 'name')
    .populate('asignadoA', 'name');
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las tareas' });
  }
});

// 2. Crear tarea (Ajustado sin departamento)
router.post('/', async (req, res) => {
  try {
    if (Array.isArray(req.body)) {
      const tareasConUsuario = req.body.map(tarea => ({
        nombre: tarea.nombre,
        descripcion: tarea.descripcion || '',
        asignadoA: tarea.asignadoA || null,
        usuario: req.user.id
      }));
      const tareasGuardadas = await Tarea.insertMany(tareasConUsuario);
      return res.status(201).json(tareasGuardadas);
    } 

    const { nombre, descripcion, asignadoA } = req.body;
    const nuevaTarea = new Tarea({
      nombre,
      descripcion,
      asignadoA: asignadoA || null,
      usuario: req.user.id
    });

    await nuevaTarea.save();
    const tareaPoblada = await Tarea.findById(nuevaTarea._id).populate('usuario', 'name').populate('asignadoA', 'name');
    res.status(201).json(tareaPoblada);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tarea' });
  }
});

// 3. Actualizar tarea (Ajustado sin departamento)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { completada, asignadoA } = req.body;

    const tarea = await Tarea.findOne({
      _id: id,
      $or: [{ usuario: req.user.id }, { asignadoA: req.user.id }]
    });

    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada o no autorizada' });
    }

    if (completada !== undefined) tarea.completada = completada;
    if (asignadoA !== undefined) tarea.asignadoA = asignadoA || null;

    await tarea.save();
    const tareaActualizada = await Tarea.findById(id).populate('usuario', 'name').populate('asignadoA', 'name');
    res.json(tareaActualizada);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tarea' });
  }
});

// 4. Eliminar tarea
router.delete('/:id', async (req, res) => {
  try {
    const tarea = await Tarea.findOneAndDelete({ _id: req.params.id, usuario: req.user.id });
    if (!tarea) return res.status(404).json({ error: 'No encontrado' });
    res.json({ message: 'Eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error' });
  }
});

export default router;