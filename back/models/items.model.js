import mongoose, { Schema } from 'mongoose';

const ItemSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        unique: true
    },
    ad: {
        type: Number,
        required: true
    },
    ap: {
        type: Number,
        required: true
    },
    armor: {
        type: Number,
        required: true
    },
    mr: {
        type: Number,
        required: true
    },
    hp: {
        type: Number,
        required: true
    },
    oro: {
        type: Number,
        required: true,
        default: 0
    },
}, {
    timestamps: true
});

export default mongoose.model('Item', ItemSchema);

