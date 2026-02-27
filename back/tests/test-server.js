// test-server.js
const BASE_URL = 'http://localhost:3000';

async function testearEndpoints() {
    console.log("🚀 Iniciando pruebas de integración...\n");
    let idCreado = null; // Guardaremos el ID del usuario que creemos

    // --- TEST 1: Verificar que la API responde (GET /api) ---
    try {
        const res = await fetch(`${BASE_URL}/api`);
        const data = await res.json();
        
        if (res.status === 200 && data.message === 'Api funcionando') {
            console.log("✅ GET /api -> Funcionando");
        } else {
            console.error("❌ GET /api -> Falló", data);
        }
    } catch (e) { console.error("❌ Error conectando al servidor. ¿Está prendido?"); return; }

    // --- TEST 2: Crear un usuario (POST /) ---
    try {
        const nuevoUser = { nombre: "Tester", nivel: 50 };
        const res = await fetch(`${BASE_URL}/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoUser)
        });
        const data = await res.json();

        if (res.status === 200 && data.nombre === "Tester") {
            console.log(`✅ POST / -> Usuario creado con ID: ${data.id}`);
            idCreado = data.id; // ¡GUARDAMOS EL ID PARA USARLO LUEGO!
        } else {
            console.error("❌ POST / -> Falló", data);
        }
    } catch (e) { console.error("❌ POST / -> Error de red", e); }

    // --- TEST 3: Obtener ese usuario específico (GET /:id) ---
    if (idCreado) {
        try {
            const res = await fetch(`${BASE_URL}/${idCreado}`);
            const data = await res.json();

            if (res.status === 200 && data.id === idCreado) {
                console.log("✅ GET /:id -> Usuario encontrado correctamente");
            } else {
                console.error("❌ GET /:id -> No coincidieron los datos", data);
            }
        } catch (e) { console.error("❌ GET /:id -> Error", e); }
    }

    // --- TEST 4: Borrar el usuario (DELETE /:id) ---
    if (idCreado) {
        try {
            const res = await fetch(`${BASE_URL}/${idCreado}`, {
                method: 'DELETE'
            });

            if (res.status === 200) {
                console.log("✅ DELETE /:id -> Usuario eliminado");
            } else if (res.status === 404){
                console.error("❌ DELETE /:id -> Usuario no encontrado");
            } else{
                console.error("❌ DELETE /:id -> Falló al eliminar");
            }
        } catch (e) { console.error("❌ DELETE -> Error", e); }
    }

    if (idCreado) {
        try {
            const res = await fetch(`${BASE_URL}/${idCreado}`);
            
            if (res.status === 404) {
                console.log("✅ GET /:id (Post-Delete) -> Correctamente retorna 404 Not Found");
            } else {
                console.error("❌ GET /:id -> El usuario sigue vivo o dio otro error");
            }
        } catch (e) { console.error("❌ Error final", e); }
    }
    
    console.log("\n🏁 Pruebas finalizadas.");
}

testearEndpoints();