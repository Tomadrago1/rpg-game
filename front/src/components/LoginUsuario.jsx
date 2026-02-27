import axios from "axios";
import { useState } from "react";
import "../styles/LoginUsuario.css";
import { useNavigate } from "react-router-dom";

function LoginUsuario() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .post("/api/jugador/login", {
        nombre: nombre,
        password: password,
      })
      .then((response) => {
        setConfirmacion(response.data.message);
        setError("");
        setTimeout(() => {
          localStorage.setItem(
            "usuarioLogueado",
            JSON.stringify(response.data.jugadorData._id),
          );
          navigate("/jugador/profile");
        }, 500);
      })
      .catch((error) => {
        setError(error.response?.data?.message);
        setConfirmacion("");
      });
  };

  return (
    <main>
      <form onSubmit={handleLogin}>
        <label htmlFor="nombre">Nombre:</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <label htmlFor="password">Contraseña:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Iniciar sesion</button>
      </form>
      {confirmacion ? <label>{confirmacion}</label> : <label>{error}</label>}
      <button onClick={() => navigate(`/jugador/signup`)}>Crear cuenta</button>
    </main>
  );
}
export default LoginUsuario;
