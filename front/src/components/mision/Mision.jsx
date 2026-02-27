import { useHacerMision } from "../../hooks/useHacerMision"
import MisionButton from "./MisionButton";

const MisionItem = ({ mision, usuario, tiempoActual }) => {
    const { ejecutarMision, mensaje, cargandoMision, proximoHorario } = useHacerMision();
    return (
        <ul>
            <li>{mision.nombre}</li>
            <li>{mision.descripcion}</li>
            <li>Nivel requerido: {mision.nivel_requerido}</li>
            <li>Recompensas</li>
            <ul>
                <li>Experiencia: {mision.recompensa.xp}</li>
                <li>Oro: {mision.recompensa.oro}</li>
            </ul>
            <MisionButton mision={mision} usuario={usuario} tiempoActual={tiempoActual} proximoHorario={proximoHorario} cargandoMision={cargandoMision} mensaje={mensaje} ejecutarMision={ejecutarMision} />
        </ul>
    );
}

export default MisionItem