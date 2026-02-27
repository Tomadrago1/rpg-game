import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/SignUpUsuario.css";

function CrearUsuario() {
    const [nombre, setNombre] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("")
    const [confimarcion, setConfirmacion] = useState("")
    const navigate = useNavigate()

    const handleSignUp = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setConfirmacion("")
            setError("Las contraseñas tienen que ser iguales");
            return;
        } 
        axios.post("/api/jugador", {
            nombre: nombre,
            password: password,
            inventario: [],
            nivel: 0,
            oro: 0,
            xp: 0, 
        })
        .then((response) => {
            setConfirmacion(response.data.message);
            setError("");
            setTimeout(() => {
                navigate("/jugador/login");
            }, 1500);
        })
        .catch((error) => {         
            setError(error.response?.data?.message || "Error al crear usuario");
            setConfirmacion("");
        });
    };

    return (
        <form onSubmit={handleSignUp}>
            <h2>Crear Cuenta</h2>
            <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Nombre de usuario"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
            />
            <input
                type="password"
                id="password"
                name="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirmar contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
            />
            <button type="submit">Crear usuario</button>
            {error && 
            <label className="error-message">{error}</label>}
            {confimarcion && 
            <label className="success-message">{confimarcion}</label>}

        </form>
    );
}

export default CrearUsuario;
