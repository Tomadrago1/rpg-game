import mongoose, { Schema } from 'mongoose';

const JugadorSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    inventario: [{
        type: Schema.Types.ObjectId,
        ref: 'Item'                
    }],
    nivel: {
        type: Number,
        required: true
    },
    oro: {
        type: Number,
        required: true,
        default: 0
    },
    xp: {
        type: Number,
        default: 0
    },
}, {
    timestamps: true
});

export default mongoose.model('Jugador', JugadorSchema);

