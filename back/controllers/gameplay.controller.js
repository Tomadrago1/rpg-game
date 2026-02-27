import Jugador from "../models/jugadores.model.js";
import Item from "../models/items.model.js";
import Mision from "../models/misiones.model.js";
import JugadorMision from "../models/jugadorMision.model.js";


export const hacerMision = async (req, res) => {
    try {
        const idJugador = req.params.id
        const { idMision } = req.body
        const jugador = await Jugador.findById(idJugador)
        const mision = await Mision.findById(idMision)
        if (jugador.nivel < mision.nivel_requerido) {
            return res.status(403).json({ message: "No tiene el nivel requerido para hacer la mision" })
        }
        let probabilidadExito = 50 + ((jugador.nivel - mision.nivel_requerido) * 10);
        if (probabilidadExito > 95) {
            probabilidadExito = 95;
        }
        const jugadorMision = await JugadorMision.findOne({ jugador_id: idJugador, mision_id: idMision });
        if (jugadorMision && jugadorMision.disponible_en > Date.now()) {
            return res.status(403).json({ message: `Mision disponible el dia ${jugadorMision.disponible_en}`, proximoIntento: jugadorMision.disponible_en });
        }
        const ganoLaMision = Math.random() * 100 <= probabilidadExito;
        const proximoIntento = new Date(Date.now() + 5 * 60 * 1000); // 5 minutos de espera para el próximo intento
        if (jugadorMision) {
            await JugadorMision.findOneAndUpdate(
                { _id: jugadorMision._id },
                {
                    $inc: {
                        intentos_totales: 1,
                        veces_ganada: ganoLaMision ? 1 : 0
                    },
                    $set: { disponible_en: proximoIntento }
                }
            );
        } else {
            await JugadorMision.create({
                jugador_id: idJugador,
                mision_id: idMision,
                veces_ganada: ganoLaMision ? 1 : 0,
                intentos_totales: 1,
                disponible_en: proximoIntento
            });
        }
        if (ganoLaMision) {
            const oroAnterior = jugador.oro
            jugador.oro += mision.recompensa.oro;
            jugador.xp += mision.recompensa.xp;
            await jugador.save();

            return res.status(200).json({
                message: `¡Misión superada! Ganaste ${mision.recompensa.oro} de oro y ${mision.recompensa.xp} XP. El nuevo oro del usuario es: ${jugador.oro}, el anterior era: ${oroAnterior}`,
                proximoIntento,
                jugador,
            });
        } else {
            return res.status(200).json({
                message: `Has fallado la misión. Inténtalo de nuevo en ${Math.floor((proximoIntento - Date.now()) / 1000 / 60)} minutos.`,
                victoria: false,
                proximoIntento
            });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error en el servidor", error });
    }
}

export const misionDisponible = async (req, res) => {
    try {
        const idJugador = req.params.id
        const idMision = req.query.idMision
        const jugadorMision = await JugadorMision.findOne({ jugador_id: idJugador, mision_id: idMision });
        if (jugadorMision && jugadorMision.disponible_en > Date.now()) {
            return res.status(200).json({ disponible: false, proximoIntento: jugadorMision.disponible_en });
        } else {
            return res.status(200).json({ disponible: true });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error en el servidor", error });
    }
}