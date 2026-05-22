import mongoose from 'mongoose';

const tareaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true
  },
  descripcion: {
    type: String,
    trim: true,
    default: ''
  },
  completada: {
    type: Boolean,
    default: false
  },
  usuario: { // El creador de la tarea
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  asignadoA: { // El usuario delegado
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  }
}, { timestamps: true });

export default mongoose.model('Tarea', tareaSchema);