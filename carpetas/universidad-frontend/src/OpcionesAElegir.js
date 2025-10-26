import React from "react";
import Sidebar from "./componentes/Sidebar";
import NotaEducativa from "./componentes/NotaEducativa";
import TablaDeNotas from "./TablaDeNotas";
import CalendarioWidget from "./componentes/CalendarioWidget";
import "./OpcionesAElegir.css";

export default function OpcionesAElegir() {
  console.log("🎯 OPCIONESAELEGIR - Este componente SÍ se está ejecutando");

  return (
    <div className="educativa-layout">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <main className="contenido">
        <h1 style={{color: 'red', fontSize: '30px'}}>🎯 ¿SE VE ESTE TEXTO?</h1>
        <TablaDeNotas />
      </main>

      <CalendarioWidget />
    </div>
  );
}