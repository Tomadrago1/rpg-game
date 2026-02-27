import { useCheckButton } from "../../hooks/useCheckButton";
import { useVerificarDisponibilidad } from "../../hooks/useVerificarDisponibilidad";

const MisionButton = ({ mision, usuario, cargandoMision, mensaje, ejecutarMision }) => {
    const { proximoHorario, cargando } = useVerificarDisponibilidad(usuario, mision, cargandoMision);
    const { isButtonDisabled } = useCheckButton(proximoHorario);


    if (cargando) {
        return <button disabled={true}>Cargando...</button>;
    }

    const renderButton = () => {
        if (mision.nivel_requerido > usuario?.nivel) {
            return <button disabled={true}>Necesita ser nivel {mision.nivel_requerido}</button>;
        } else if (cargandoMision) {
            return <button disabled={true}>Ejecutando misión...</button>;
        } else if (isButtonDisabled()) {
            return <button disabled={true}>Misión disponible a las {new Date(proximoHorario).toLocaleTimeString()}</button>;
        }
        else {
            return <button onClick={() => ejecutarMision(mision._id, usuario._id)}>Hacer misión</button>;
        }
    }

    return (
        <div>
            {renderButton()}
            {mensaje && <label>{mensaje}</label>}
        </div>
    );
}

export default MisionButton