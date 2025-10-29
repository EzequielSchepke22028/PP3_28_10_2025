import React from "react";
import Sidebar from "./components/Sidebar";
import NotaEducativa from "./components/NotaEducativa";
import TablaDeNotas from "./TablaDeNotas";
import CalendarioWidget from "./components/CalendarioWidget";
import "./OpcionesAElegir.css";

export default function OpcionesAElegir() {
  return (
    <div className="educativa-layout">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <main className="contenido">
        <TablaDeNotas />
      </main>
    
      <CalendarioWidget />
    </div>
  );
}