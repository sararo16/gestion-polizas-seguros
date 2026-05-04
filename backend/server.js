const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "seguros.json");

// Helpers para no repetir código de lectura/escritura
const getPolizas = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
const savePolizas = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// --- ENDPOINTS ---

app.get("/polizas", (req, res) => {
    try {
        res.json(getPolizas());
    } catch (e) {
        res.status(500).send("Error al cargar los datos");
    }
});

app.get("/polizas/:id", (req, res) => {
    const lista = getPolizas();
    const item = lista.find(p => p.id_poliza === req.params.id);
    item ? res.json(item) : res.status(404).json({ msg: "No existe la póliza" });
});

app.post("/polizas", (req, res) => {
    const polizas = getPolizas();
    const nueva = req.body;

    // Validación básica de ID 
    const regexID = /^ID\d{5}$/;
    if (!regexID.test(nueva.id_poliza)) {
        return res.status(400).json({ error: "Formato de ID incorrecto (ID + 5 números)" });
    }

    // Validación de matrícula 
    const regexMatricula = /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/;
    if (!regexMatricula.test(nueva.matricula)) {
        return res.status(400).json({ error: "Matrícula no válida" });
    }

    if (polizas.some(p => p.id_poliza === nueva.id_poliza)) {
        return res.status(409).json({ error: "El ID ya está registrado" });
    }

    polizas.push(nueva);
    savePolizas(polizas);
    res.status(201).json(nueva);
});

app.put("/polizas", (req, res) => {
    const polizas = getPolizas();
    const { id_poliza, ...datosNuevos } = req.body;
    
    const idx = polizas.findIndex(p => p.id_poliza === id_poliza);
    if (idx === -1) return res.status(404).send("Póliza no encontrada");

    polizas[idx] = { 
        ...polizas[idx], 
        ...datosNuevos, 
        id_poliza: polizas[idx].id_poliza, 
        matricula: polizas[idx].matricula 
    };

    savePolizas(polizas);
    res.json(polizas[idx]);
});

app.delete("/polizas/:id", (req, res) => {
    const polizas = getPolizas();
    const nuevas = polizas.filter(p => p.id_poliza !== req.params.id);
    
    if (polizas.length === nuevas.length) return res.status(404).send("ID no encontrado");
    
    savePolizas(nuevas);
    res.json({ success: true });
});

// Estadísticas filtradas
app.get("/estadisticas", (req, res) => {
    const polizas = getPolizas();
    const { transmision, comb_electrico, siniestro } = req.query;

    let filtrados = polizas.filter(p => {
        let match = true;
        if (transmision && p.transmision !== transmision) match = false;
        if (comb_electrico && p.comb_electrico !== comb_electrico) match = false;
        if (siniestro !== undefined && p.siniestro != siniestro) match = false;
        return match;
    });

    if (filtrados.length === 0) return res.json({ total: 0 });

    const conSiniestro = filtrados.filter(p => p.siniestro == 1).length;
    const mediaCoche = filtrados.reduce((acc, p) => acc + p.edad_coche, 0) / filtrados.length;
    const mediaTomador = filtrados.reduce((acc, p) => acc + p.edad_tomador, 0) / filtrados.length;

    res.json({
        total: filtrados.length,
        porcentajeSiniestro: ((conSiniestro / filtrados.length) * 100).toFixed(2) + "%",
        porcentajeSinSiniestro: (((filtrados.length - conSiniestro) / filtrados.length) * 100).toFixed(2) + "%",
        mediaEdadCoche: mediaCoche.toFixed(2),
        mediaEdadTomador: mediaTomador.toFixed(2)
    });
});

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));