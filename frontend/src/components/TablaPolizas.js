export default function TablaPolizas({ polizas, onEliminar, onEditar }) {

  if (!polizas || polizas.length === 0) {
    return <div className="no-data">No se han encontrado registros en el sistema.</div>;
  }

  return (
    <div className="table-container">
      <table className="policy-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Vigencia</th>
            <th>Matrícula</th>
            <th>Coche</th>
            <th>Tomador</th>
            <th>Cilindrada</th>
            <th>Cil.</th>
            <th>Cambio</th>
            <th>Motor</th>
            <th>Peso</th>
            <th>Siniestro</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {polizas.map((p) => (
            <tr key={p.id_poliza}>
              <td className="bold">{p.id_poliza}</td>
              <td>{p.vigencia} m</td>
              <td className="mono">{p.matricula}</td>
              <td>{p.edad_coche}a</td>
              <td>{p.edad_tomador}a</td>
              <td>{p.cilindrada}cc</td>
              <td>{p.cilindros}</td>
              <td>
                <span className={`badge ${p.transmision.toLowerCase()}`}>
                  {p.transmision}
                </span>
              </td>
              <td>
                <span className={`badge ${p.comb_electrico === "Eléctrico" ? "ev" : "ice"}`}>
                  {p.comb_electrico}
                </span>
              </td>
              <td>{p.peso}kg</td>
              <td>
                <span className={p.siniestro ? "status-yes" : "status-no"}>
                  {p.siniestro === 1 ? "Sí" : "No"}
                </span>
              </td>
              <td className="btn-group">
                <button className="edit-btn" onClick={() => onEditar(p)}>
                  Editar
                </button>
                <button className="del-btn" onClick={() => onEliminar(p.id_poliza)}>
                  Borrar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}