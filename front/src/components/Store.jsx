import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../styles/Store.css';
import { useAuth } from "../hooks/useAuth";

function Store() {
    const navigate = useNavigate()
    const [items, setItems] = useState([])
    const [error, setError] = useState("")
    const [comprado, setComprado] = useState("")

    const { usuario, cargando } = useAuth()

    useEffect(() => {
        axios.get("/api/item/")
            .then(response => {
                setItems(response.data);
            })
            .catch(error => setError(error.response.data.message))

    }, [])

    const handleBuy = (id) => {
        axios.put(`/api/jugador/comprar/${usuario._id}`, { item_id: id }).
            then(response => {
                console.log("Compro el item")
                setComprado(`${response.data.message}. Volviendo al perfil`);
                setError("")
                setTimeout(() => {
                    navigate("/jugador/profile")
                }, 500)
            }).
            catch(error => {
                setError(error.response.data.message)
                setComprado("")
            })
    }

    const renderButton = (id_item, oro_item) => {
        if (usuario?.inventario?.some(item => item._id === id_item)) {
            return <button disabled={true}>En propiedad</button>
        } else if (oro_item > usuario?.oro) {
            return <button disabled={true}>Oro insuficiente</button>
        } else {
            return <button onClick={() => handleBuy(id_item)}>Comprar</button>
        }
    }

    if (cargando) {
        return <h2>Cargando tienda</h2>;
    }

    return (
        <main>
            <h1>Tienda</h1>
            {items?.map(item => (
                <ul key={item._id}>
                    <li>Nombre: {item.nombre}</li>
                    <li>Costo: {item.oro}</li>
                    <li>AD: {item.ad}</li>
                    <li>AP: {item.ap}</li>
                    <li>ARMOR: {item.armor}</li>
                    <li>MR: {item.mr}</li>
                    <li>HP: {item.mr}</li>
                    {renderButton(item._id, item.oro)}
                </ul>
            ))
            }
            {error ? <label>{error}</label> : <label>{comprado}</label>}
            <button onClick={() => navigate("/jugador/profile")}>Volver al perfil</button>
        </main >
    )
}

export default Store