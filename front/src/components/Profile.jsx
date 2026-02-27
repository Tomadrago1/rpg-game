import "../styles/Profile.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Profile() {
    const navigate = useNavigate()
    const { usuario, cargando } = useAuth();

    if (cargando) {
        return <h2>Cargando perfil</h2>;
    }
    return (
        <div className="profile-container">
            <h2>Perfil de {usuario?.nombre}</h2>
            <ul>
                <li><strong>Nivel:</strong> <span className="stat-value">{usuario?.nivel}</span></li>
                <li><strong>Oro:</strong> <span className="stat-value">{usuario?.oro}</span></li>
                <li><strong>XP:</strong> <span className="stat-value">{usuario?.xp}</span></li>
                <li>
                    <strong>Inventario:</strong>
                    <ul>
                        {usuario?.inventario.map((item) => (
                            <li key={item._id}>{item.nombre}</li>
                        ))}
                    </ul>
                </li>
            </ul>
            <div>
                <button onClick={() => (navigate("/store"))}>Ir a la tienda</button>
                <button onClick={() => (navigate("/misiones"))}>Ir a las misiones</button>
            </div>
            <button onClick={() => {
                localStorage.removeItem("usuarioLogueado");
                navigate("/jugador/login");
            }}>Cerrar sesión</button>
        </div >
    )
}

export default Profile
