import mongoose, { Schema } from 'mongoose';

const MisionSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        unique: true
    },
    descripcion: {
        type: String,
        required: true
    },
    nivel_requerido: {
        type: Number,
        required: true
    },
    recompensa: {
        xp: { type: Number, default: 100 },
        oro: { type: Number, default: 0 }
    }
}, {
    timestamps: true
});

export default mongoose.model('Mision', MisionSchema);