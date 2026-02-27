import { Router } from "express";
import {
    findAll,
    create,
    getOne,
    remove,
    update
} from '../controllers/misiones.controller.js';

export const routerMisiones = Router();

routerMisiones.get('/', findAll)
routerMisiones.get('/:id', getOne)
routerMisiones.post('/', create)
routerMisiones.delete('/:id', remove)
routerMisiones.put('/:id', update)