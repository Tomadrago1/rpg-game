import Item from "../models/items.model.js";

export const findAll = async (req, res) => {
    try {
        const items = await Item.find()
        console.log("Items encontrados con exito")
        return res.status(200).json(items)
    } catch (error) {
        return res.status(500).json({ message: 'Hubo un error', error })
    }
};

export const create = async (req, res) => {
    try {
        await Item.syncIndexes();
        const { nombre, ad, ap, armor, mr, hp, oro } = req.body
        const item = await Item.create({ nombre, ad, ap, armor, mr, hp, oro })
        console.log("Item creado con exito")
        return res.status(201).json({ item, message: "Item creado con exito" })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "El nombre del item ya existe" });
        }
        return res.status(500).json({ message: "Error del servidor", error });
    }
}

export const getOne = async (req, res) => {
    try {
        const id = req.params.id
        const item = await Item.findById(id)
        if (item) {
            console.log("Item encontrado con exito")
            return res.status(200).json(item)
        } else {
            console.log("Item no encontrado")
            return res.status(404).json({ message: "Item no encontrado" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error del servidor", error })
    }
}

export const remove = async (req, res) => {
    try {
        const id = req.params.id
        const deleted = await Item.findByIdAndDelete(id)
        if (deleted) {
            console.log("Item eliminado con exito")
            return res.status(200).json({ message: "Item eliminado con exito" })
        } else {
            return res.status(404).json({ message: "Item no encontrado" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error del servidor", error })
    }
}

export const update = async (req, res) => {
    try {
        const id = req.params.id
        const editData = req.body
        const edit = await Item.findByIdAndUpdate(id, editData, { returnDocument: 'after' });
        if (edit) {
            console.log("Item editado con exito")
            return res.status(200).json({ edit, message: "Item editado con exito" })
        } else {
            return res.status(404).json({ message: "Item no encontrado" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error del servidor", error })
    }
}

export const deleteAll = async (req, res) => {
    try {
        const resultado = await Item.deleteMany({});

        console.log(`Se eliminaron ${resultado.deletedCount} items de la base de datos.`);

        return res.status(200).json({
            message: "Todos los items han sido eliminados correctamente",
            cantidadBorrados: resultado.deletedCount
        });

    } catch (error) {
        console.error("Error al intentar borrar la colección:", error);
        return res.status(500).json({ message: "Error del servidor al borrar", error });
    }
}