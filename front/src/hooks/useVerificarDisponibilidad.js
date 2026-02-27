import { useState, useEffect } from "react";
import axios from "axios";

export const useVerificarDisponibilidad = (usuario, mision, cargandoMision) => {
    const [proximoHorario, setProximoHorario] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const verificarDisponibilidad = async () => {
            setCargando(true);
            try {
                const response = await axios.get(`/api/jugador-mision/mision-disponible/${usuario._id}`, {
                    params: { idMision: mision._id }
                });
                const data = response.data;
                if (!data.disponible && data.proximoIntento) {
                    setProximoHorario(data.proximoIntento);
                } else {
                    setProximoHorario(null);
                }
            } catch (error) {
                console.error("Error verificando disponibilidad:", error.response?.data?.message || error.message);
            } finally {
                setCargando(false);
            }
        };
        if (usuario?._id && mision?._id && !cargandoMision) {
            verificarDisponibilidad();
        }
    }, [usuario?._id, mision?._id, cargandoMision]);
    return { proximoHorario, cargando };
}