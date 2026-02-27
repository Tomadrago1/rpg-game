
import request from 'supertest';
import mongoose from 'mongoose';
import { jest, describe, it, expect, beforeAll, beforeEach, afterAll } from '@jest/globals';
import app from '../server.js';
import Jugador from '../models/jugadores.model.js';

// Damos más tiempo porque estos tests son más pesados
jest.setTimeout(30000);

describe('⚔️ MERN RPG - Test Suite Completa', () => {

    // --- SETUP DEL ENTORNO ---
    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            // Usa tu variable de entorno o string de conexión
            await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://tomasdragotta2_db_user:97szstFFpe8zlFVg@cluster0.6lpsxwi.mongodb.net/?appName=Cluster0');
        }
    });

    // Limpiamos la arena de combate antes de cada test para que no se mezclen los datos
    beforeEach(async () => {
        await Jugador.deleteMany({});
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });


    // --- ESCENARIO 1: EL VIAJE DEL HÉROE (Ciclo de vida completo) ---
    // Este test cuenta una historia: Crear -> Verificar -> Jugar/Actualizar -> Morir/Borrar
    describe('📜 Escenario 1: Ciclo de Vida Completo', () => {
        
        it('Debería permitir a un jugador nacer, crecer y ser eliminado', async () => {
            // 1. NACIMIENTO (Create)
            const datosIniciales = {
                nombre: "Novato123",
                nivel: 1,
                inventario: ["Palo de madera"]
            };
            const resCreate = await request(app).post('/api/jugador').send(datosIniciales);
            expect(resCreate.statusCode).toBe(201);
            const idJugador = resCreate.body._id; // ¡Guardamos el ID para usarlo después!

            // 2. CRECIMIENTO (Update - Level Up)
            // Simulamos que jugó y subió a nivel 10
            const nuevosDatos = { 
                nivel: 10,
                inventario: ["Espada de Hierro", "Escudo"] // Reemplaza el inventario anterior
            };
            const resUpdate = await request(app).put(`/api/jugador/${idJugador}`).send(nuevosDatos);
            expect(resUpdate.statusCode).toBe(200);
            expect(resUpdate.body.edit.nivel).toBe(10); // Verificamos que subió de nivel

            // 3. VERIFICACIÓN (Get One)
            // Nos aseguramos que la base de datos realmente guardó el cambio
            const resGet = await request(app).get(`/api/jugador/${idJugador}`);
            expect(resGet.body.nivel).toBe(10);
            expect(resGet.body.inventario).toContain("Espada de Hierro");

            // 4. MUERTE (Delete)
            const resDelete = await request(app).delete(`/api/jugador/${idJugador}`);
            expect(resDelete.statusCode).toBe(200); // O 204

            // 5. EL FANTASMA (Verificar que ya no existe)
            const resCheckDead = await request(app).get(`/api/jugador/${idJugador}`);
            expect(resCheckDead.statusCode).toBe(404);
        });
    });


    // --- ESCENARIO 2: REGLAS DEL JUEGO (Validaciones y Errores) ---
    describe('🚫 Escenario 2: Intentando romper las reglas', () => {

        it('No debería permitir clones (Unique Key Constraint)', async () => {
            // Creamos al original
            await Jugador.create({ nombre: "ElUnico", nivel: 99, inventario: [] });

            // Intentamos crear al clon
            const res = await request(app).post('/api/jugador').send({
                nombre: "ElUnico", // Mismo nombre
                nivel: 1,
                inventario: []
            });

            // Esperamos que falle (400 Bad Request o 500 Server Error, según tu controller)
            expect(res.statusCode).not.toBe(201);
        });

        it('Debería manejar IDs falsos con elegancia', async () => {
            const idFalso = new mongoose.Types.ObjectId(); // ID válido pero inexistente
            
            // Intentar borrar a alguien que no existe
            const resDelete = await request(app).delete(`/api/jugador/${idFalso}`);
            expect(resDelete.statusCode).toBe(404);

            // Intentar actualizar a alguien que no existe
            const resUpdate = await request(app).put(`/api/jugador/${idFalso}`).send({ nivel: 9000 });
            expect(resUpdate.statusCode).toBe(404);
        });
    });


    // --- ESCENARIO 3: MULTIJUGADOR (Manejo de múltiples datos) ---
    describe('👥 Escenario 3: Gestión Masiva', () => {
        
        it('Debería listar correctamente múltiples jugadores', async () => {
            // Insertamos 3 jugadores de golpe directamente en Mongo
            await Jugador.insertMany([
                { nombre: "JugadorA", nivel: 5, inventario: [] },
                { nombre: "JugadorB", nivel: 8, inventario: [] },
                { nombre: "JugadorC", nivel: 2, inventario: [] }
            ]);

            // Pedimos la lista a la API
            const res = await request(app).get('/api/jugador');

            expect(res.statusCode).toBe(200);
            expect(res.body).toHaveLength(3); // Tienen que ser exactamente 3
            
            // Verificamos que venga uno de los nombres esperados
            const nombres = res.body.map(j => j.nombre);
            expect(nombres).toContain("JugadorB");
        });
    });


    // --- ESCENARIO 4: INVENTARIO DINÁMICO (Prueba de Update Parcial) ---
    describe('🎒 Escenario 4: Gestión de Inventario', () => {
        
        it('Debería actualizar SOLO el inventario sin tocar el nivel', async () => {
            // 1. Crear jugador nivel 50
            const player = await Jugador.create({ 
                nombre: "Mercader", 
                nivel: 50, 
                inventario: ["Manzana"] 
            });

            // 2. Solo enviamos el campo 'inventario' en el PUT
            const res = await request(app)
                .put(`/api/jugador/${player._id}`)
                .send({ 
                    inventario: ["Manzana", "Poción", "Mapa"] 
                });

            // 3. Verificamos
            expect(res.body.edit.inventario).toHaveLength(3);
            expect(res.body.edit.nivel).toBe(50); // EL NIVEL NO DEBIÓ CAMBIAR
        });
    });

});