import { hacerMision, misionDisponible } from "../controllers/gameplay.controller.js";
import { Router } from "express";

export const routerJugadorMision = Router()

routerJugadorMision.post('/hacer-mision/:id', hacerMision)
routerJugadorMision.get('/mision-disponible/:id', misionDisponible)