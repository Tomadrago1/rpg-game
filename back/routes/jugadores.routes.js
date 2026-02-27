import { Router } from "express";
import {
    findAll,
    create,
    getOne,
    remove,
    update,
    login,
    deleteAll,
    buy
} from '../controllers/jugadores.controller.js';

export const routerJugadores = Router();

routerJugadores.get('/', findAll)
routerJugadores.post('/login', login)
routerJugadores.get('/:id', getOne)
routerJugadores.post('/', create)
routerJugadores.delete('/deleteall', deleteAll)
routerJugadores.delete('/:id', remove)
routerJugadores.put('/comprar/:id', buy)
routerJugadores.put('/:id', update)


