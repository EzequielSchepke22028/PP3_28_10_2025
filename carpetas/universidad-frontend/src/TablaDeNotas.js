import React, { useState, useEffect } from "react";
import "./TablaDeNotas.css";
import * as XLSX from "xlsx";

function TablaDeNotas() {
  const [materias, setMaterias] = useState([]);
  const [modoEdicion, setModoEdicion] = useState({});

  const token = localStorage.getItem("token"); // Token del login

  // Traer materias desde backend al cargar
  useEffect(() => {
    const obtenerMaterias = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/materias", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error("Error al cargar materias");
        const data = await response.json();
        setMaterias(data);
      } catch (error) {
        console.error(error);
      }
    };
    obtenerMaterias();
  }, []);

  // Exportar a Excel
  const exportarNotasAExcel = () => {
    const datosParaExcel = materias.map((materia) => ({
      ID: materia._id,
      Año: materia.anio,
      Materia: materia.nombre,
      Correlativas: materia.correlativas,
      Nota: materia.nota,
      Estado: materia.estado,
      Condición: materia.condicion,
    }));

    const hoja = XLSX.utils.json_to_sheet(datosParaExcel);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, "Notas");
    XLSX.writeFile(libro, "LibretaVirtual.xlsx");
  };

  const toggleEdicion = (id, campo) => {
    const clave = `${id}-${campo}`;
    setModoEdicion((prev) => ({
      ...prev,
      [clave]: !prev[clave],
    }));
  };

  const evaluarCondicion = (materia, todasPromocionadas) => {
    const estado = materia.estado;
    if (estado === "Desaprobada-Recursar") return "-Recursar";
    if (estado === "A final") return "Dar final";
    if (estado === "Promocionada") return "Aprobada";
    if (estado === "Valor incorrecto") return "-";
    return todasPromocionadas ? "Disponible para cursar" : "Requiere Correlativas";
  };

  const manejarCambio = (id, campo, valor) => {
    const nuevasMaterias = materias.map((materia) =>
      materia._id === id ? { ...materia, [campo]: valor } : materia
    );

    const materiaEditada = nuevasMaterias.find((m) => m._id === id);

    if (campo === "nota") {
      const notaNumerica = parseFloat(valor);
      if (valor.trim() === "") {
        materiaEditada.estado = "";
      } else if (isNaN(notaNumerica) || notaNumerica > 10) {
        materiaEditada.estado = "Valor incorrecto";
      } else if (notaNumerica >= 7) {
        materiaEditada.estado = "Promocionada";
      } else if (notaNumerica >= 4) {
        materiaEditada.estado = "A final";
      } else {
        materiaEditada.estado = "Desaprobada-Recursar";
      }
    }

    nuevasMaterias.forEach((materia) => {
      const idsCorrelativas = materia.correlativas
        .split(",")
        .map((id) => id.trim())
        .filter((id) => id !== "-");

      const notasCorrelativas = idsCorrelativas.map((id) => {
        const correlativa = nuevasMaterias.find((m) => m._id === id);
        return correlativa ? parseFloat(correlativa.nota) : null;
      });

      const todasPromocionadas = notasCorrelativas.every(
        (nota) => nota !== null && nota >= 7 && nota < 11
      );

      materia.condicion = evaluarCondicion(materia, todasPromocionadas);
    });

    setMaterias(nuevasMaterias);
  };

  // Guardar una materia al backend
  const guardarMateria = async (materia) => {
    try {
      const bodyToSend = {
        nota: materia.nota,
        estado: materia.estado,
        correlativas: materia.correlativas,
        condicion: materia.condicion
      };

      const response = await fetch(`http://localhost:3000/api/materias/${materia._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(bodyToSend)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error al guardar materia:", errorText);
      } else {
        console.log("Materia guardada:", materia.nombre);
      }
    } catch (error) {
      console.error("Error al conectar con el backend:", error);
    }
  };

  const renderTablaPorAnio = (anio, color, titulo) => (
    <section className="tabla-materias">
      <h3>{`${color} ${titulo}`}</h3>
      <table>
        <thead>
          <tr>
            <th>N°</th>
            <th>Correlativa/s</th>
            <th>Materia</th>
            <th>Nota</th>
            <th>Estado</th>
            <th>Condición</th>
          </tr>
        </thead>
        <tbody>
          {materias
            .filter((materia) => materia.anio === anio)
            .map((materia) => (
              <tr key={materia._id}>
                <td>{materia.id}</td>
                <td>
                  <div className="campo-editable">
                    <input
                      type="text"
                      value={materia.correlativas}
                      readOnly={!modoEdicion[`${materia._id}-correlativas`]}
                      className={`campo-input ${modoEdicion[`${materia._id}-correlativas`] ? "editable" : "correlativas-bloqueado"}`}
                      onChange={(e) => manejarCambio(materia._id, "correlativas", e.target.value)}
                    />
                    <button onClick={() => { toggleEdicion(materia._id, "correlativas"); guardarMateria(materia); }} className="lapiz-btn">
                      {modoEdicion[`${materia._id}-correlativas`] ? "✔️" : "✏️"}
                    </button>
                  </div>
                </td>
                <td className="columna-grisada">{materia.nombre}</td>
                <td>
                  <div className="campo-editable">
                    <input
                      type="text"
                      value={materia.nota}
                      readOnly={!modoEdicion[`${materia._id}-nota`]}
                      className={`campo-input ${modoEdicion[`${materia._id}-nota`] ? "editable" : "nota-bloqueada"}`}
                      onChange={(e) => manejarCambio(materia._id, "nota", e.target.value)}
                    />
                    <button onClick={() => { toggleEdicion(materia._id, "nota"); guardarMateria(materia); }} className="lapiz-btn">
                      {modoEdicion[`${materia._id}-nota`] ? "✔️" : "✏️"}
                    </button>
                  </div>
                </td>
                <td>
                  <div className="campo-editable">
                    <select
                      value={materia.estado}
                      onChange={(e) => manejarCambio(materia._id, "estado", e.target.value)}
                      disabled={!modoEdicion[`${materia._id}-estado`]}
                      className={`campo-input ${modoEdicion[`${materia._id}-estado`] ? "editable" : "estado-bloqueado"}`}
                    >
                      <option value="">-- Seleccionar estado --</option>
                      <option value="Desaprobada-Recursar">Desaprobada-Recursar</option>
                      <option value="A final">A final</option>
                      <option value="Promocionada">Promocionada</option>
                      <option value="Valor incorrecto">Valor incorrecto</option>
                    </select>
                    <button onClick={() => { toggleEdicion(materia._id, "estado"); guardarMateria(materia); }} className="lapiz-btn">
                      {modoEdicion[`${materia._id}-estado`] ? "✔️" : "✏️"}
                    </button>
                  </div>
                </td>
                <td>
                  <input
                    type="text"
                    value={materia.condicion}
                    readOnly
                    className="condicion-bloqueada"
                  />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </section>
  );

  return (
    <div>
      <button onClick={exportarNotasAExcel} className="boton-exportar">
        📤 Exportar a Excel
      </button>

      {renderTablaPorAnio(1, "📘", "1º Año Analisis de Sistemas - IFTS 4")}
      {renderTablaPorAnio(2, "📗", "2º Año Analisis de Sistemas - IFTS 4")}
      {renderTablaPorAnio(3, "📙", "3º Año Analisis de Sistemas - IFTS 4")}
    </div>
  );
}

export default TablaDeNotas;
