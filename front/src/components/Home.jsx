import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
    const navigate = useNavigate();
    return (
        <main>
            <h1>Bienvenido a la página de inicio</h1>
            <button onClick={() => navigate(`/jugador/login`)}>Iniciar sesión</button>
        </main>
    );
}

export default Home;