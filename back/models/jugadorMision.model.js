import mongoose, { Schema } from 'mongoose';

const JugadorMisionSchema = new Schema({
    jugador_id: { 
        type: Schema.Types.ObjectId, 
        ref: 'Jugador', 
        required: true 
    },
    mision_id: { 
        type: Schema.Types.ObjectId, 
        ref: 'Mision', 
        required: true 
    },
    veces_ganada: { 
        type: Number, 
        default: 0 
    },
    intentos_totales: { 
        type: Number, 
        default: 0 
    },
    disponible_en: { 
        type: Date, 
        default: Date.now
    }
}, {
    timestamps: true
});

JugadorMisionSchema.index({ jugador_id: 1, mision_id: 1 }, { unique: true });

export default mongoose.model('JugadorMision', JugadorMisionSchema);