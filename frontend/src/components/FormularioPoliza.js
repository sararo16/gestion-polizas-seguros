import { useState, useEffect } from "react";
import { useValidacion } from "../context/ValidacionContext";

const INITIAL_STATE = {
  id_poliza: "",
  vigencia: "",
  matricula: "",
  edad_coche: "",
  edad_tomador: "",
  cilindrada: "",
  cilindros: "",
  transmision: "Manual",
  comb_electrico: "Combustión",
  peso: "",
  siniestro: "0",
};

export default function FormularioPoliza({ onGuardar, polizaEditar, onCancelar }) {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const { REGEX_ID_POLIZA, REGEX_MATRICULA } = useValidacion();

  useEffect(() => {
    if (polizaEditar) {
      setForm({ ...polizaEditar, siniestro: String(polizaEditar.siniestro) });
    } else {
      setForm(INITIAL_STATE);
    }
  }, [polizaEditar]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    
    // Forzamos mayúsculas en la matrícula automáticamente
    if (name === "matricula") value = value.toUpperCase();

    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const e = {};
    
    if (!REGEX_ID_POLIZA.test(form.id_poliza)) e.id_poliza = "Formato ID inválido (IDXXXXX)";
    if (!REGEX_MATRICULA.test(form.matricula)) e.matricula = "Matrícula española no válida";
    
    const vigencia = parseInt(form.vigencia);
    if (vigencia < 1 || vigencia > 21) e.vigencia = "Rango permitido: 1-21 meses";

    const edadC = parseInt(form.edad_coche);
    if (edadC < 0 || edadC > 10) e.edad_coche = "Máximo 10 años de antigüedad";

    const edadT = parseInt(form.edad_tomador);
    if (edadT < 18 || edadT > 90) e.edad_tomador = "Edad permitida: 18-90 años";

    // Obligatoriedad general
    Object.keys(form).forEach(key => {
      if (!form[key] && form[key] !== 0) e[key] = "Campo requerido";
    });

    return e;
  };

  const sendForm = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Parseo de tipos para el backend
    const payload = {
      ...form,
      vigencia: Number(form.vigencia),
      edad_coche: Number(form.edad_coche),
      edad_tomador: Number(form.edad_tomador),
      cilindrada: Number(form.cilindrada),
      cilindros: Number(form.cilindros),
      peso: Number(form.peso),
      siniestro: Number(form.siniestro),
    };

    onGuardar(payload);
    if (!polizaEditar) setForm(INITIAL_STATE);
  };

  return (
    <div className="form-container">
      <h3>{polizaEditar ? `Editando ${polizaEditar.id_poliza}` : "Registro de Póliza"}</h3>
      
      <form onSubmit={sendForm} className="policy-form">
        <div className="form-grid">
          
          <div className="group">
            <label>ID Póliza:</label>
            <input 
              name="id_poliza" 
              value={form.id_poliza} 
              onChange={handleChange} 
              disabled={!!polizaEditar} 
              placeholder="ID00000"
            />
            {errors.id_poliza && <small>{errors.id_poliza}</small>}
          </div>

          <div className="group">
            <label>Matrícula:</label>
            <input 
              name="matricula" 
              value={form.matricula} 
              onChange={handleChange} 
              disabled={!!polizaEditar}
              placeholder="1234ABC"
            />
            {errors.matricula && <small>{errors.matricula}</small>}
          </div>

          <div className="group">
            <label>Vigencia (meses):</label>
            <input type="number" name="vigencia" value={form.vigencia} onChange={handleChange} />
            {errors.vigencia && <small>{errors.vigencia}</small>}
          </div>

          <div className="group">
            <label>Edad Tomador:</label>
            <input type="number" name="edad_tomador" value={form.edad_tomador} onChange={handleChange} />
            {errors.edad_tomador && <small>{errors.edad_tomador}</small>}
          </div>

          <div className="group">
            <label>Edad Coche:</label>
            <input type="number" name="edad_coche" value={form.edad_coche} onChange={handleChange} />
            {errors.edad_coche && <small>{errors.edad_coche}</small>}
          </div>

          <div className="group">
            <label>Transmisión:</label>
            <select name="transmision" value={form.transmision} onChange={handleChange}>
              <option value="Manual">Manual</option>
              <option value="Automática">Automática</option>
            </select>
          </div>

          {/* Resto de campos simplificados... */}
          <div className="group">
            <label>Siniestro:</label>
            <select name="siniestro" value={form.siniestro} onChange={handleChange}>
              <option value="0">No</option>
              <option value="1">Sí</option>
            </select>
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn-primary">
            {polizaEditar ? "Guardar Cambios" : "Dar de Alta"}
          </button>
          {polizaEditar && (
            <button type="button" onClick={onCancelar} className="btn-sec">Cancelar</button>
          )}
        </div>
      </form>
    </div>
  );
}