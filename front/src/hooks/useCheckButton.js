import { useState, useEffect } from "react"

export const useCheckButton = (proximoHorario) => {
    const [tiempoActual, setTiempoActual] = useState(new Date());
    useEffect(() => {
        const intervalo = setInterval(() => {
            setTiempoActual(new Date());
        }, 1000);
        return () => clearInterval(intervalo);
    }, []);

    const isButtonDisabled = () => {
        if (proximoHorario && new Date(proximoHorario) > tiempoActual) {
            return true;
        }
        return false;
    }
    return { isButtonDisabled, tiempoActual };
}