import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import LoginUsuario from './components/LoginUsuario';
import CrearUsuario from './components/SignUpUsuario';
import Profile from './components/Profile';
import Store from './components/Store';
import Misiones from './components/mision/Misiones';

function App() {
    return (
        <BrowserRouter>
            <div>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="jugador/login" element={<LoginUsuario />} />
                    <Route path="jugador/signup" element={<CrearUsuario />} />
                    <Route path="jugador/profile" element={<Profile />} />
                    <Route path="store" element={<Store />} />
                    <Route path="misiones" element={<Misiones />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;