import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const useAuth = () => {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("")

    useEffect(() => {
        const usuarioGuardado = JSON.parse(localStorage.getItem("usuarioLogueado"));
        if (usuarioGuardado) {
            axios.get(`/api/jugador/${usuarioGuardado}`).
                then(response => {
                    localStorage.setItem("usuarioLogueado", JSON.stringify(response.data._id));
                    setUsuario(response.data);
                    setCargando(false);
                }).
                catch((error) => {
                    setError(error.response?.data?.message)
                    localStorage.removeItem("usuarioLogueado");
                    navigate("/jugador/login");
                })
        } else {
            navigate("/jugador/login");
        }
    }, [navigate]);

    return { usuario, cargando, error };
};