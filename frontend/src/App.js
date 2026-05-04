import { useState, useEffect } from "react";
import { ValidacionProvider } from "./context/ValidacionContext";
import TablaPolizas from "./components/TablaPolizas";
import FormularioPoliza from "./components/FormularioPoliza";
import Estadisticas from "./components/Estadisticas";
import "./App.css";

const API_BASE = "http://localhost:4000/polizas";

export default function App() {
  const [polizas, setPolizas] = useState([]);
  const [polizaEditar, setPolizaEditar] = useState(null);
  const [view, setView] = useState("listado"); 
  const [info, setInfo] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(true);
  const [searchId, setSearchId] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setPolizas(data);
    } catch (err) {
      notify("Error conectando con el servidor", "error");
    } finally {
      setLoading(false);
    }
  };

  const notify = (msg, type = "ok") => {
    setInfo({ msg, type });
    setTimeout(() => setInfo({ msg: "", type: "" }), 3500);
  };

  // Operaciones CRUD del enunciado
  const savePolicy = async (data) => {
    const isEdit = !!polizaEditar;
    const method = isEdit ? "PUT" : "POST";
    
    try {
      const res = await fetch(API_BASE, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Error en la operación");
      }

      notify(isEdit ? "Póliza actualizada" : "Póliza registrada");
      fetchData();
      setView("listado");
      setPolizaEditar(null);
    } catch (err) {
      notify(err.message, "error");
    }
  };

  const deletePolicy = async (id) => {
    if (!id) return;
    if (!window.confirm(`¿Eliminar definitivamente la póliza ${id}?`)) return;

    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("No se pudo eliminar");

      setPolizas(polizas.filter(p => p.id_poliza !== id));
      notify("Registro borrado");
      setSearchId("");
    } catch (err) {
      notify(err.message, "error");
    }
  };

  const startEdit = (p) => {
    setPolizaEditar(p);
    setView("form");
  };

  return (
    <ValidacionProvider>
      <div className="app-shell">
        <header className="main-header">
          <h1>SegurApp Avilés</h1>
          <p>Panel de Gestión de Seguros Automóvil</p>
        </header>

        <nav className="main-nav">
          <button className={view === "listado" ? "active" : ""} onClick={() => setView("listado")}>
            Listado
          </button>
          <button className={view === "form" ? "active" : ""} onClick={() => { setPolizaEditar(null); setView("form"); }}>
            Alta Manual
          </button>
          <button className={view === "stats" ? "active" : ""} onClick={() => setView("stats")}>
            Estadísticas
          </button>
        </nav>

        {info.msg && <div className={`alert ${info.type}`}>{info.msg}</div>}

        <main className="content">
          {view === "listado" && (
            <section className="list-section">
              <div className="toolbar">
                <div className="search-box">
                  <input 
                    type="text" 
                    placeholder="ID Póliza para borrar..." 
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value.toUpperCase())}
                  />
                  <button onClick={() => deletePolicy(searchId)} disabled={!searchId}>Eliminar</button>
                </div>
                <span className="count">Total: {polizas.length}</span>
              </div>

              {loading ? <p>Cargando datos...</p> : (
                <TablaPolizas 
                  polizas={polizas} 
                  onEliminar={deletePolicy} 
                  onEditar={startEdit} 
                />
              )}
            </section>
          )}

          {view === "form" && (
            <FormularioPoliza 
              onGuardar={savePolicy} 
              polizaEditar={polizaEditar} 
              onCancelar={() => setView("listado")} 
            />
          )}

          {view === "stats" && <Estadisticas />}
        </main>

        <footer className="main-footer">
          2º DAW — CIFP Avilés — Evaluación 2
        </footer>
      </div>
    </ValidacionProvider>
  );
}