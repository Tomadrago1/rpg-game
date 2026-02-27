import Jugador from "../models/jugadores.model.js";
import Item from "../models/items.model.js";
import bcrypt from 'bcrypt';

export const findAll = async (req, res) => {
    try {
        const jugadores = await Jugador.find().select('-password').populate('inventario');
        console.log("Usuarios encontrados con exito")
        return res.status(200).json(jugadores)
    } catch (error) {
        return res.status(500).json({ message: 'Hubo un error', error })
    }
};

export const create = async (req, res) => {
    try {
        await Jugador.syncIndexes();
        const { nombre, password, inventario, nivel, oro, xp } = req.body
        const hashedPassword = await bcrypt.hash(password, 10);
        const jugador = await Jugador.create({ nombre, password: hashedPassword, inventario, nivel, oro, xp })
        const jugadorFinal = await Jugador.findById(jugador._id).select('-password').populate('inventario');
        console.log("Jugador creado con exito")
        if (jugador) {
            return res.status(201).json({ jugadorFinal, message: "Jugador creado con exito" })
        }
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "El nombre del jugador ya existe" });
        }
        return res.status(500).json({ message: "Error del servidor", error });
    }
}

export const getOne = async (req, res) => {
    try {
        const id = req.params.id
        const jugador = await Jugador.findById(id).select('-password').populate('inventario');
        if (jugador) {
            console.log("Jugador encontrado con exito")
            return res.status(200).json(jugador)
        } else {
            console.log("Jugador no encontrado")
            return res.status(404).json({ message: "Jugador no encontrado" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error del servidor", error })
    }
}

export const remove = async (req, res) => {
    try {
        const id = req.params.id
        const deleted = await Jugador.findByIdAndDelete(id)
        if (deleted) {
            console.log("Usuario eliminado con exito")
            return res.status(200).json({ message: "Usuario eliminado con exito" })
        } else {
            return res.status(404).json({ message: "Usuario no encontrado" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error del servidor", error })
    }
}

export const update = async (req, res) => {
    try {
        const id = req.params.id
        const editData = req.body
        const edit = await Jugador.findByIdAndUpdate(id, editData, { returnDocument: 'after' });
        if (edit) {
            console.log("Usuario editado con exito")
            return res.status(200).json({ edit, message: "Usuario editado con exito" })
        } else {
            return res.status(404).json({ message: "Usuario no encontrado" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error del servidor", error })
    }
}

export const login = async (req, res) => {
    try {
        const { nombre, password } = req.body
        const jugador = await Jugador.findOne({ nombre })
        if (!jugador || !(await bcrypt.compare(password, jugador.password))) {
            console.log("Usuario o contraseña incorrectos")
            return res.status(401).json({ message: "Usuario o contraseña incorrectos" })
        }
        console.log("Inicio de sesion correcto")
        const jugadorData = jugador.toObject();
        delete jugadorData.password;
        return res.status(200).json({ jugadorData, message: "Inicio de sesion correcto" })

    } catch (error) {
        return res.status(500).json({ message: "Error del servidor", error });
    }
}

export const buy = async (req, res) => {
    try {
        const { item_id } = req.body
        const id_jugador = req.params.id
        const item = await Item.findById(item_id)
        const jugador = await Jugador.findById(id_jugador)
        const nuevoOro = jugador.oro - item.oro
        if (nuevoOro >= 0) {
            const jugadorBuy = await Jugador.findByIdAndUpdate(id_jugador, { oro: nuevoOro, $push: { inventario: item_id } }, { returnDocument: 'after' })
            if (jugadorBuy) {
                console.log("Item comprado con exito")
                return res.status(200).json({
                    jugadorBuy,
                    message: "Item comprado con exito"
                })
            } else {
                console.log("Jugador no encontrado")
                return res.status(404).json({ message: "Jugador no encontrado" })
            }
        } else {
            return res.status(403).json({ message: "No tiene suficiente oro" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error en el servidor", error })
    }
}

export const deleteAll = async (req, res) => {
    try {
        const resultado = await Jugador.deleteMany({});

        console.log(`Se eliminaron ${resultado.deletedCount} jugadores de la base de datos.`);

        return res.status(200).json({
            message: "Todos los jugadores han sido eliminados correctamente",
            cantidadBorrados: resultado.deletedCount
        });

    } catch (error) {
        console.error("Error al intentar borrar la colección:", error);
        return res.status(500).json({ message: "Error del servidor al borrar", error });
    }
}