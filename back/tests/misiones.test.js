import request from 'supertest';
import mongoose from 'mongoose';
import { jest, describe, it, expect, beforeAll, beforeEach, afterAll } from '@jest/globals';
import app from '../server.js';
import Mision from '../models/misiones.model.js'; // Asegúrate de que la ruta sea correcta

// Timeout para evitar fallos si Mongo tarda en responder
jest.setTimeout(15000);

describe('📜 API Misiones - Test Suite', () => {

    // --- SETUP ---
    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://tomasdragotta2_db_user:97szstFFpe8zlFVg@cluster0.6lpsxwi.mongodb.net/?appName=Cluster0');
        }
    });

    beforeEach(async () => {
        // Limpiamos la tabla de misiones antes de cada test
        await Mision.deleteMany({});
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    // --- 1. POST (Crear Misiones) ---
    describe('POST /api/mision', () => {
        
        it('Debería crear una misión con recompensas por defecto', async () => {
            const nuevaMision = {
                nombre: "Matar Ratas",
                descripcion: "Limpia el sótano de la taberna",
                nivel_requerido: 1
                // No enviamos recompensa para probar los defaults
            };

            const res = await request(app).post('/api/mision').send(nuevaMision);

            expect(res.statusCode).toBe(201);
            expect(res.body.nombre).toBe(nuevaMision.nombre);
            // Verificamos los defaults del Schema
            expect(res.body.recompensa.xp).toBe(100); 
            expect(res.body.recompensa.oro).toBe(0);
        });

        it('Debería crear una misión con recompensas personalizadas', async () => {
            const misionEpica = {
                nombre: "Matar al Dragón",
                descripcion: "Ve a la montaña y sobrevive",
                nivel_requerido: 50,
                recompensa: {
                    xp: 5000,
                    oro: 1000
                }
            };

            const res = await request(app).post('/api/mision').send(misionEpica);

            expect(res.statusCode).toBe(201);
            expect(res.body.recompensa.xp).toBe(5000);
            expect(res.body.recompensa.oro).toBe(1000);
        });

        it('Debería fallar si el nombre ya existe (Unique Check)', async () => {
            // 1. Creamos la primera
            await Mision.create({ 
                nombre: "Repetida", 
                descripcion: "X", 
                nivel_requerido: 1 
            });

            // 2. Intentamos crear la segunda igual
            const res = await request(app).post('/api/mision').send({
                nombre: "Repetida",
                descripcion: "Otra descripcion",
                nivel_requerido: 5
            });

            // Esperamos 400 (Bad Request) porque tu controlador maneja el error 11000
            expect(res.statusCode).toBe(400); 
            expect(res.body.message).toMatch(/existe/i);
        });
    });

    // --- 2. GET (Leer Misiones) ---
    describe('GET /api/mision', () => {
        
        it('Debería devolver la lista de todas las misiones', async () => {
            await Mision.create({ nombre: "M1", descripcion: "D1", nivel_requerido: 1 });
            await Mision.create({ nombre: "M2", descripcion: "D2", nivel_requerido: 2 });

            const res = await request(app).get('/api/mision');

            expect(res.statusCode).toBe(200);
            expect(res.body).toHaveLength(2);
        });

        it('Debería devolver una misión específica por ID', async () => {
            const mision = await Mision.create({ 
                nombre: "Buscar", 
                descripcion: "D", 
                nivel_requerido: 1 
            });

            const res = await request(app).get(`/api/mision/${mision._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.nombre).toBe("Buscar");
        });
    });

    // --- 3. PUT (Actualizar Misiones) ---
    describe('PUT /api/mision/:id', () => {
        
        it('Debería actualizar la descripción y el oro de la recompensa', async () => {
            const mision = await Mision.create({ 
                nombre: "Original", 
                descripcion: "Vieja", 
                nivel_requerido: 1,
                recompensa: { xp: 10, oro: 5 }
            });

            const updates = {
                descripcion: "Nueva y mejorada",
                recompensa: { xp: 10, oro: 500 } // Subimos el pago
            };

            const res = await request(app)
                .put(`/api/mision/${mision._id}`)
                .send(updates);

            expect(res.statusCode).toBe(200);
            expect(res.body.edit.descripcion).toBe("Nueva y mejorada");
            expect(res.body.edit.recompensa.oro).toBe(500);
        });
    });

    // --- 4. DELETE (Borrar Misiones) ---
    describe('DELETE /api/mision/:id', () => {
        
        it('Debería eliminar una misión correctamente', async () => {
            const mision = await Mision.create({ 
                nombre: "Borrar", 
                descripcion: "D", 
                nivel_requerido: 1 
            });

            const res = await request(app).delete(`/api/mision/${mision._id}`);
            
            expect(res.statusCode).toBe(200);

            // Verificamos que ya no exista
            const busqueda = await Mision.findById(mision._id);
            expect(busqueda).toBeNull();
        });
    });

});