import React, { useState, useEffect } from "react";
import "./TablaDeNotas.css";

function TablaDeNotas() {
  const [materias, setMaterias] = useState([
    // 📘 1º Año
    { id: 101, anio: 1, correlativas: "-", nombre: "Matemática", nota: "", estado: "", fecha: "" },
    { id: 102, anio: 1, correlativas: "-", nombre: "Lógica", nota: "", estado: "", fecha: "" },
    { id: 103, anio: 1, correlativas: "-", nombre: "Introducción a la Programación", nota: "", estado: "", fecha: "" },
    { id: 104, anio: 1, correlativas: "-", nombre: "Arquitectura de Computadoras", nota: "", estado: "", fecha: "" },
    { id: 105, anio: 1, correlativas: "-", nombre: "Inglés Técnico I", nota: "", estado: "", fecha: "" },    
    { id: 106, anio: 1, correlativas: "-", nombre: "Práctica Profesionalizante I", nota: "", estado: "", fecha: "" },

    // 📗 2º Año
    { id: 201, anio: 2, correlativas: "101, 103", nombre: "Programación I", nota: "", estado: "", fecha: "" },
    { id: 202, anio: 2, correlativas: "101", nombre: "Estadística", nota: "", estado: "", fecha: "" },        
    { id: 203, anio: 2, correlativas: "104", nombre: "Sistemas Operativos", nota: "", estado: "", fecha: "" }, 
    { id: 204, anio: 2, correlativas: "102", nombre: "Bases de Datos", nota: "", estado: "", fecha: "" },      
    { id: 205, anio: 2, correlativas: "105", nombre: "Inglés Técnico II", nota: "", estado: "", fecha: "" }, 
    { id: 206, anio: 2, correlativas: "106", nombre: "Práctica Profesionalizante II", nota: "", estado: "", fecha: "" },

    // 📙 3º Año
    { id: 301, anio: 3, correlativas: "201", nombre: "Programación II", nota: "", estado: "", fecha: "" },    
    { id: 302, anio: 3, correlativas: "204", nombre: "Análisis de Sistemas", nota: "", estado: "", fecha: "" },
    { id: 303, anio: 3, correlativas: "203", nombre: "Redes y Comunicaciones", nota: "", estado: "", fecha: "" },
    { id: 304, anio: 3, correlativas: "202", nombre: "Gestión de Proyectos", nota: "", estado: "", fecha: "" },
    { id: 305, anio: 3, correlativas: "205", nombre: "Inglés Técnico III", nota: "", estado: "", fecha: "" },
    { id: 306, anio: 3, correlativas: "206", nombre: "Práctica Profesionalizante III", nota: "", estado: "", fecha: "" },
  ]);

  const [modoEdicion, setModoEdicion] = useState({});

  // Función para determinar estado automáticamente según la nota
  const determinarEstado = (nota) => {
    if (!nota || nota.trim() === "") return "";
    
    const notaNumerica = parseFloat(nota);
    if (isNaN(notaNumerica)) return "Valor incorrecto";
    if (notaNumerica > 10) return "Valor incorrecto";
    if (notaNumerica >= 7) return "Promocionada";
    if (notaNumerica >= 4) return "A final";
    return "Desaprobada-Recursar";
  };

  // Función para CARGAR notas desde MongoDB
  const cargarNotasDesdeBackend = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/test-cargar-notas', {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });

      const result = await response.json();

      if (result.success) {
        const notasGuardadas = result.data;
        const materiasActualizadas = materias.map(materia => {
          const notaGuardada = notasGuardadas.find(nota => nota.materia === materia.nombre);
          if (notaGuardada) {
            return { 
              ...materia, 
              nota: notaGuardada.nota.toString(),
              estado: determinarEstado(notaGuardada.nota.toString()),
              fecha: new Date(notaGuardada.fecha).toLocaleDateString('es-AR')
            };
          }
          return materia;
        });
        
        setMaterias(materiasActualizadas);
      }

    } catch (error) {
      console.error('Error cargando notas:', error);
    }
  };

  // Cargar notas al iniciar
  useEffect(() => {
    cargarNotasDesdeBackend();
  }, []);

  // Función para GUARDAR nota en MongoDB
  const guardarNotaEnBackend = async (materia) => {
    try {
      // Solo guardar si hay una nota válida
      if (!materia.nota || materia.nota.trim() === "" || isNaN(parseFloat(materia.nota))) {
        return;
      }

      const bodyToSend = {
        materia: materia.nombre,
        nota: parseFloat(materia.nota),
        observacion: `Nota de ${materia.nombre} - Año ${materia.anio}`,
        fecha: new Date()
      };

      const response = await fetch('http://localhost:3000/api/test-notas', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bodyToSend)
      });

      const result = await response.json();

      if (result.success) {
        // Actualizar fecha localmente
        const materiasActualizadas = materias.map(m => 
          m.id === materia.id 
            ? { ...m, fecha: new Date().toLocaleDateString('es-AR') }
            : m
        );
        setMaterias(materiasActualizadas);
      }

    } catch (error) {
      console.error('Error de conexión:', error);
    }
  };

  const toggleEdicion = (id, campo) => {
    const clave = `${id}-${campo}`;
    const nuevoModo = !modoEdicion[clave];
    
    setModoEdicion((prev) => ({
      ...prev,
      [clave]: nuevoModo
    }));

    // Si estamos terminando la edición (click en GUARDAR), guardar
    if (!nuevoModo && campo === "nota") {
      const materia = materias.find(m => m.id === id);
      if (materia) {
        guardarNotaEnBackend(materia);
      }
    }
  };

  const manejarCambio = (id, campo, valor) => {
    const nuevasMaterias = materias.map((materia) =>
      materia.id === id ? { ...materia, [campo]: valor } : materia
    );

    const materiaEditada = nuevasMaterias.find((m) => m.id === id);

    if (campo === "nota") {
      // Determinar estado automáticamente según la nota
      materiaEditada.estado = determinarEstado(valor);
    }

    setMaterias(nuevasMaterias);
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
            <th>Fecha</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {materias
            .filter((materia) => materia.anio === anio)
            .map((materia) => (
              <tr key={materia.id}>
                <td>{materia.id}</td>
                <td>
                  <div className="campo-editable">
                    <input
                      type="text"
                      value={materia.correlativas}
                      readOnly={!modoEdicion[`${materia.id}-correlativas`]}
                      className={`campo-input ${modoEdicion[`${materia.id}-correlativas`] ? "editable" : "correlativas-bloqueado"}`}
                      onChange={(e) => manejarCambio(materia.id, "correlativas", e.target.value)}
                    />
                    <button 
                      onClick={() => toggleEdicion(materia.id, "correlativas")} 
                      className="lapiz-btn"
                    >       
                      {modoEdicion[`${materia.id}-correlativas`] ? "✔️" : "🎓​​️"}
                    </button>
                  </div>
                </td>
                <td className="columna-grisada">{materia.nombre}</td>
                <td>
                  <div className="campo-editable">
                    <input
                      type="text"
                      value={materia.nota}
                      readOnly={!modoEdicion[`${materia.id}-nota`]}
                      className={`campo-input ${modoEdicion[`${materia.id}-nota`] ? "editable" : "nota-bloqueada"}`}
                      onChange={(e) => manejarCambio(materia.id, "nota", e.target.value)}
                      style={{ 
                        width: '80px',
                        height: '30px',
                        fontSize: '16px',
                        textAlign: 'center',
                        border: modoEdicion[`${materia.id}-nota`] ? '3px solid #007bff' : '2px solid #ccc',
                        background: modoEdicion[`${materia.id}-nota`] ? '#e6f7ff' : '#f8f9fa',
                        borderRadius: '5px',
                        padding: '5px',
                        color: '#000'
                      }}
                    />
                    <button 
                      onClick={() => toggleEdicion(materia.id, "nota")} 
                      style={{ 
                        background: modoEdicion[`${materia.id}-nota`] ? '#28a745' : '#17a2b8',
                        color: 'white',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        marginLeft: '8px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    >
                      {modoEdicion[`${materia.id}-nota`] ? "GUARDAR" : " EDITAR ✏️"}
                    </button>
                  </div>
                </td>
                <td>
                  <input
                    type="text"
                    value={materia.fecha}
                    readOnly
                    style={{
                      width: '100px',
                      textAlign: 'center',
                      border: '1px solid #ddd',
                      background: '#f8f9fa',
                      borderRadius: '3px',
                      padding: '5px',
                      fontSize: '12px'
                    }}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    value={materia.estado}
                    readOnly
                    style={{
                      width: '150px',
                      textAlign: 'center',
                      border: '1px solid #ddd',
                      background: '#f8f9fa',
                      borderRadius: '3px',
                      padding: '5px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: materia.estado === "Promocionada" ? 'green' : 
                             materia.estado === "A final" ? 'orange' : 
                             materia.estado === "Desaprobada-Recursar" ? 'red' : 
                             materia.estado === "Valor incorrecto" ? 'purple' : 'black'
                    }}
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
      <h2 className="titulo-libreta">MI LIBRETA VIRTUAL</h2>
      {renderTablaPorAnio(1, "📘", "1º Año Analisis de Sistemas - IFTS 4")}
      {renderTablaPorAnio(2, "📗", "2º Año Analisis de Sistemas - IFTS 4")}
      {renderTablaPorAnio(3, "📙", "3º Año Analisis de Sistemas - IFTS 4")}
    </div>
  );
}

export default TablaDeNotas;