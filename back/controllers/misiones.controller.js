import Mision from "../models/misiones.model.js";

export const findAll = async (req, res) => {
    try {
        const misiones = await Mision.find()
        console.log("Misiones encontradas con exito")
        return res.status(200).json(misiones)
    } catch (error) {
        return res.status(500).json({ message: 'Hubo un error', error })
    }
};

export const create = async (req, res) => {
    try {
        const { nombre, nivel_requerido, descripcion, recompensa } = req.body
        console.log(req.body)
        const mision = await Mision.create({ nombre, nivel_requerido, descripcion, recompensa })
        console.log("Mision creada con exito")
        return res.status(201).json(mision)
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "El nombre de la mision ya existe" });
        }
        return res.status(500).json({ message: "Error del servidor", error });
    }
}

export const getOne = async (req, res) => {
    try {
        const id = req.params.id
        const mision = await Mision.findById(id)
        if (mision) {
            console.log("Mision encontrada con exito")
            return res.status(200).json(mision)
        } else {
            console.log("Mision no encontrada")
            return res.status(404).json({ message: "Mision no encontrada" })
        }
    } catch (error) {
        return res.status(500).json({ message: 'Hubo un error', error })
    }
}

export const remove = async (req, res) => {
    try {
        const id = req.params.id
        const deleted = await Mision.findByIdAndDelete(id)
        if (deleted) {
            console.log("Mision eliminada con exito")
            return res.status(200).json({ message: "Mision eliminada con exito" })
        } else {
            return res.status(404).json({ message: "Mision no encontrado" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Hubo un error", error })
    }
}

export const update = async (req, res) => {
    try {
        const id = req.params.id
        const editData = req.body
        const edit = await Mision.findByIdAndUpdate(id, editData, { returnDocument: 'after' });
        if (edit) {
            console.log("Mision editada con exito")
            return res.status(200).json({ edit, message: "Mision editada con exito" })
        } else {
            return res.status(404).json({ message: "Mision no encontrada" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Hubo un error", error })
    }
}