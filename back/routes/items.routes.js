import { Router } from "express";
import {
    findAll,
    create,
    getOne,
    remove,
    update,
} from '../controllers/items.controller.js';

export const routerItems = Router();

routerItems.get('/', findAll)
routerItems.get('/:id', getOne)
routerItems.post('/', create)
routerItems.delete('/:id', remove)
routerItems.put('/:id', update)