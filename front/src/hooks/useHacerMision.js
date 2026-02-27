import axios from "axios"
import { useState } from "react"

export const useHacerMision = () => {
    const [mensaje, setMensaje] = useState("")
    const [cargandoMision, setCargandoMision] = useState(false)
    const [proximoHorario, setProximoHorario] = useState(null)
    const ejecutarMision = async (idMision, idUsuario) => {
        setCargandoMision(true)
        setMensaje("")
        try {
            const response = await axios.post(`/api/jugador-mision/hacer-mision/${idUsuario}`, { idMision })
            console.log(response)
            setProximoHorario(response.data.proximoIntento)
            setMensaje(response.data.message)
            setCargandoMision(false)
        } catch (error) {
            setMensaje(error.response?.data?.message)
            setProximoHorario(error.response?.data?.proximoIntento)
            setCargandoMision(false)
        }
    }
    return { ejecutarMision, cargandoMision, mensaje, proximoHorario }
}