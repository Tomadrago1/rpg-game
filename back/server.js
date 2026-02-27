import express from 'express';
import { routerJugadores } from './routes/jugadores.routes.js';
import { routerMisiones } from './routes/misiones.routes.js';
import { routerItems } from './routes/items.routes.js';
import { routerJugadorMision } from './routes/jugadorMision.routes.js';
import { db_connector } from './db_connection.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());


app.get('/api', (req, res) => {
    res.json({ message: 'Api funcionando' });
});

app.use("/api/mision", routerMisiones);
app.use("/api/jugador", routerJugadores);
app.use("/api/item", routerItems);
app.use("/api/jugador-mision", routerJugadorMision)

const iniciarServidor = async () => {
    await db_connector();
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
};

if (process.env.NODE_ENV !== 'test') {
    iniciarServidor();
}

export default app;