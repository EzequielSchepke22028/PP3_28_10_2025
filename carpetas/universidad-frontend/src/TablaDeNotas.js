import React, { useState, useEffect } from "react";
import "./TablaDeNotas.css";

function TablaDeNotas() {
  console.log("🎯 COMPONENTE TablaDeNotas CARGADO");

  const [materias, setMaterias] = useState([
    { id: 101, anio: 1, correlativas: "-", nombre: "Matemática", nota: "", estado: "", condicion: "" },
    { id: 102, anio: 1, correlativas: "-", nombre: "Lógica", nota: "", estado: "", condicion: "" },
    { id: 103, anio: 1, correlativas: "-", nombre: "Introducción a la Programación", nota: "", estado: "", condicion: "" },
    { id: 104, anio: 1, correlativas: "-", nombre: "Arquitectura de Computadoras", nota: "", estado: "", condicion: "" },
    { id: 105, anio: 1, correlativas: "-", nombre: "Inglés Técnico I", nota: "", estado: "", condicion: "" },    
    { id: 106, anio: 1, correlativas: "-", nombre: "Práctica Profesionalizante I", nota: "", estado: "", condicion: "" },
    { id: 201, anio: 2, correlativas: "101, 103", nombre: "Programación I", nota: "", estado: "", condicion: "" },
    { id: 202, anio: 2, correlativas: "101", nombre: "Estadística", nota: "", estado: "", condicion: "" },        
    { id: 203, anio: 2, correlativas: "104", nombre: "Sistemas Operativos", nota: "", estado: "", condicion: "" }, 
    { id: 204, anio: 2, correlativas: "102", nombre: "Bases de Datos", nota: "", estado: "", condicion: "" },      
    { id: 205, anio: 2, correlativas: "105", nombre: "Inglés Técnico II", nota: "", estado: "", condicion: "" }, 
    { id: 206, anio: 2, correlativas: "106", nombre: "Práctica Profesionalizante II", nota: "", estado: "", condicion: "" },
    { id: 301, anio: 3, correlativas: "201", nombre: "Programación II", nota: "", estado: "", condicion: "" },    
    { id: 302, anio: 3, correlativas: "204", nombre: "Análisis de Sistemas", nota: "", estado: "", condicion: "" },
    { id: 303, anio: 3, correlativas: "203", nombre: "Redes y Comunicaciones", nota: "", estado: "", condicion: "" },
    { id: 304, anio: 3, correlativas: "202", nombre: "Gestión de Proyectos", nota: "", estado: "", condicion: "" },
    { id: 305, anio: 3, correlativas: "205", nombre: "Inglés Técnico III", nota: "", estado: "", condicion: "" },
    { id: 306, anio: 3, correlativas: "206", nombre: "Práctica Profesionalizante III", nota: "", estado: "", condicion: "" },
  ]);

  const [modoEdicion, setModoEdicion] = useState({});

  // Función para CARGAR notas desde MongoDB
  const cargarNotasDesdeBackend = async () => {
    try {
      console.log('🎯 Cargando notas desde MongoDB...');
      
      const response = await fetch('http://localhost:3000/api/test-cargar-notas', {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });

      const result = await response.json();
      console.log('🎯 Notas cargadas:', result);

      if (result.success) {
        // Actualizar las materias con las notas guardadas
        const notasGuardadas = result.data;
        const materiasActualizadas = materias.map(materia => {
          const notaGuardada = notasGuardadas.find(nota => nota.materia === materia.nombre);
          return notaGuardada ? { ...materia, nota: notaGuardada.nota.toString() } : materia;
        });
        
        setMaterias(materiasActualizadas);
      }

    } catch (error) {
      console.error('❌ Error cargando notas:', error);
    }
  };

  // Cargar notas al iniciar
  useEffect(() => {
    cargarNotasDesdeBackend();
  }, []);

  // Función para GUARDAR nota en MongoDB
  const guardarNotaEnBackend = async (materia) => {
    try {
      console.log('🎯 [GUARDAR] Ejecutando guardarNotaEnBackend');
      console.log('🎯 [GUARDAR] Materia:', materia.nombre);
      console.log('🎯 [GUARDAR] Nota:', materia.nota);

      // Solo guardar si hay una nota válida
      if (!materia.nota || materia.nota.trim() === "" || isNaN(parseFloat(materia.nota))) {
        console.log('🎯 [GUARDAR] No hay nota válida para guardar');
        alert('❌ Ingresá una nota válida primero');
        return;
      }

      const bodyToSend = {
        materia: materia.nombre,
        nota: parseFloat(materia.nota),
        observacion: `Nota de ${materia.nombre}`,
        fecha: new Date()
      };

      console.log('🎯 [GUARDAR] Enviando al backend:', bodyToSend);

      const response = await fetch('http://localhost:3000/api/test-notas', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bodyToSend)
      });

      const result = await response.json();
      console.log('🎯 [GUARDAR] Respuesta del backend:', result);

      if (result.success) {
        console.log('✅ [GUARDAR] Nota guardada en MongoDB');
        alert(`✅ Nota de ${materia.nombre} guardada correctamente!`);
        
        // Recargar las notas después de guardar
        cargarNotasDesdeBackend();
      } else {
        console.error('❌ [GUARDAR] Error:', result.error);
        alert(`❌ Error al guardar: ${result.error}`);
      }

    } catch (error) {
      console.error('❌ [GUARDAR] Error de conexión:', error);
      alert('❌ Error de conexión con el servidor');
    }
  };

  const toggleEdicion = (id, campo) => {
    console.log('🎯 toggleEdicion - ID:', id, 'Campo:', campo);
    const clave = `${id}-${campo}`;
    setModoEdicion((prev) => ({
      ...prev,
      [clave]: !prev[clave],
    }));
  };

  const manejarCambio = (id, campo, valor) => {
    console.log('🎯 manejarCambio - ID:', id, 'Campo:', campo, 'Valor:', valor);
    const nuevasMaterias = materias.map((materia) =>
      materia.id === id ? { ...materia, [campo]: valor } : materia
    );
    setMaterias(nuevasMaterias);
  };

  return (
    <div>
      <h2>MI LIBRETA VIRTUAL</h2>
      <p style={{ color: 'red', fontWeight: 'bold' }}>
        🎯 Las notas se guardan en MongoDB y se cargan automáticamente
      </p>
      
      <table border="1" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Materia</th>
            <th>Nota</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {materias.map((materia) => (
            <tr key={materia.id}>
              <td>{materia.nombre}</td>
              <td>
                <input
                  type="text"
                  value={materia.nota}
                  onChange={(e) => manejarCambio(materia.id, "nota", e.target.value)}
                  placeholder="Ingresá nota"
                />
              </td>
              <td>
                <button 
                  onClick={() => {
                    console.log('🎯 BOTÓN GUARDAR para:', materia.nombre);
                    guardarNotaEnBackend(materia);
                  }}
                  style={{
                    background: 'green',
                    color: 'white',
                    padding: '5px 10px',
                    border: 'none',
                    borderRadius: '3px'
                  }}
                >
                  💾 GUARDAR
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaDeNotas;