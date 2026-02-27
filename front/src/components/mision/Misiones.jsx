import { useState, useEffect } from "react"
import axios from "axios"
import { useAuth } from "../../hooks/useAuth"
import { useNavigate } from "react-router-dom"
import MisionItem from "./Mision"

function Misiones() {
    const [misiones, setMisiones] = useState([])
    const [error, setError] = useState("")
    const { usuario, cargando } = useAuth()
    const navigate = useNavigate()



    useEffect(() => {
        console.log("Recargando misiones")
        axios.get("/api/mision").
            then(response => setMisiones(response.data)).
            catch(error => setError(error.response.data.message))
    }, [])



    if (cargando) {
        return (<h1>Cargando misiones</h1>)
    }

    return (
        <main>
            <h1>Misiones</h1>
            {misiones?.map(mision =>
                <MisionItem key={mision._id} mision={mision} usuario={usuario} />
            )}
            {error && <label>{error}</label>}
            <button onClick={() => navigate("/jugador/profile")}>Volver</button>
        </main >
    )
}

export default Misiones