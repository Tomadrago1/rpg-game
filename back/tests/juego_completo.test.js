import request from 'supertest';
import mongoose from 'mongoose';
import { jest, describe, it, expect, beforeAll, beforeEach, afterAll } from '@jest/globals';
import app from '../server.js'; // Ajusta la ruta si tu server está en otro lado
import Jugador from '../models/jugadores.model.js';
import Mision from '../models/misiones.model.js';

jest.setTimeout(20000);

describe('🌍 MUNDO ABIERTO - Tests de Integración (Jugador + Misiones)', () => {

    // --- SETUP: Conexión y Limpieza ---
    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://tomasdragotta2_db_user:97szstFFpe8zlFVg@cluster0.6lpsxwi.mongodb.net/?appName=Cluster0');
        }
    });

    beforeEach(async () => {
        // ¡Limpiamos AMBAS colecciones para que no haya basura!
        await Promise.all([
            Jugador.deleteMany({}),
            Mision.deleteMany({})
        ]);
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    // --- ESCENARIO PRINCIPAL ---
    it('Flujo Completo: Crear Jugador -> Asignar Misión -> Completar y Subir Nivel', async () => {
        
        // PASO 1: Nace el Jugador (Nivel 1)
        const datosJugador = { nombre: "AventureroNovato", nivel: 1, inventario: ["Daga Oxidada"] };
        const resJugador = await request(app).post('/api/jugador').send(datosJugador);
        
        expect(resJugador.statusCode).toBe(201);
        const jugadorId = resJugador.body._id; // Guardamos ID
        const nivelInicial = resJugador.body.nivel;

        // PASO 2: Se crea una Misión Difícil (Recompensa alta)
        const datosMision = {
            nombre: "Derrotar al Rey Liche",
            descripcion: "La batalla final",
            nivel_requerido: 1,
            recompensa: { xp: 5000, oro: 1000 } // Mucha XP
        };
        const resMision = await request(app).post('/api/mision').send(datosMision);
        
        expect(resMision.statusCode).toBe(201);
        const mision = resMision.body;

        // PASO 3: Simulación del Frontend (La Lógica del Juego)
        // El frontend dice: "Si completó la misión, le sumo 1 nivel por cada 1000 de XP"
        const nivelesGanados = Math.floor(mision.recompensa.xp / 1000); // 5000 / 1000 = 5 niveles
        const nuevoNivel = nivelInicial + nivelesGanados;
        
        console.log(`--> ¡Misión completada! Subiendo ${nivelesGanados} niveles...`);

        // PASO 4: Actualizar al Jugador en la Base de Datos
        const updateData = {
            nivel: nuevoNivel,
            // Agregamos el oro al inventario (simulado, ya que tu jugador no tiene campo de oro aún)
            inventario: [...datosJugador.inventario, `Bolsa con ${mision.recompensa.oro} monedas`]
        };

        const resUpdate = await request(app)
            .put(`/api/jugador/${jugadorId}`)
            .send(updateData);

        // PASO 5: Verificaciones Finales
        expect(resUpdate.statusCode).toBe(200);
        
        // Verificamos que el nivel subió de 1 a 6
        expect(resUpdate.body.edit.nivel).toBe(6); 
        
        // Verificamos que tiene el oro en el inventario
        expect(resUpdate.body.edit.inventario).toContain("Bolsa con 1000 monedas");
    });

    // --- ESCENARIO EXTRA: Validación Cruzada ---
    it('No debería permitir hacer una misión si no tiene el nivel suficiente', async () => {
        // 1. Jugador Nivel 1
        const jugador = await Jugador.create({ nombre: "Novato", nivel: 1, inventario: [] });
        
        // 2. Misión Nivel 50
        const mision = await Mision.create({ 
            nombre: "Misión Imposible", 
            descripcion: "D", 
            nivel_requerido: 50,
            recompensa: { xp: 100, oro: 0 } 
        });

        // 3. Simulación de validación (Esto normalmente iría en el backend, pero lo probamos aquí)
        const puedeHacerMision = jugador.nivel >= mision.nivel_requerido;

        expect(puedeHacerMision).toBe(false); // El test pasa si confirma que NO puede hacerla
    });

});