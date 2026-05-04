import { useState } from "react";

export default function Estadisticas() {
  const [filtros, setFiltros] = useState({
    transmision: "",
    comb_electrico: "",
    siniestro: "",
  });

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFiltros({ ...filtros, [name]: value });
  };

  // Petición al backend según los filtros seleccionados
  const obtenerStats = async () => {
    setLoading(true);
    setError("");

    try {
      // Construcción de la query string
      const q = new URLSearchParams();
      if (filtros.transmision) q.append("transmision", filtros.transmision);
      if (filtros.comb_electrico) q.append("comb_electrico", filtros.comb_electrico);
      if (filtros.siniestro !== "") q.append("siniestro", filtros.siniestro);

      const res = await fetch(`http://localhost:4000/estadisticas?${q.toString()}`);
      
      if (!res.ok) throw new Error("Error al obtener datos");

      const data = await res.json();
      setStats(data);
    } catch (err) {
      setError("Error de conexión con el servidor");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="stats-container">
      <h2>Estadísticas Agregadas</h2>

      <div className="filtros-box">
        <div className="form-group">
          <label>Transmisión:</label>
          <select name="transmision" onChange={handleChange}>
            <option value="">Todas</option>
            <option value="Manual">Manual</option>
            <option value="Automática">Automática</option>
          </select>
        </div>

        <div className="form-group">
          <label>Motor:</label>
          <select name="comb_electrico" onChange={handleChange}>
            <option value="">Todos</option>
            <option value="Combustión">Combustión</option>
            <option value="Eléctrico">Eléctrico</option>
          </select>
        </div>

        <div className="form-group">
          <label>Siniestro:</label>
          <select name="siniestro" onChange={handleChange}>
            <option value="">Todos</option>
            <option value="1">Sí</option>
            <option value="0">No</option>
          </select>
        </div>

        <button className="btn-stats" onClick={obtenerStats} disabled={loading}>
          {loading ? "Cargando..." : "Filtrar estadísticas"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {stats && (
        <div className="results-grid">
          <article className="card">
            <h3>{stats.total}</h3>
            <p>Total pólizas</p>
          </article>
          <article className="card warning">
            <h3>{stats.porcentajeSiniestro}%</h3>
            <p>Con Siniestro</p>
          </article>
          <article className="card success">
            <h3>{stats.porcentajeSinSiniestro}%</h3>
            <p>Sin Siniestro</p>
          </article>
          <article className="card">
            <h3>{stats.mediaEdadCoche}</h3>
            <p>Media Edad Coche</p>
          </article>
          <article className="card">
            <h3>{stats.mediaEdadTomador}</h3>
            <p>Media Edad Tomador</p>
          </article>
        </div>
      )}
    </section>
  );
}