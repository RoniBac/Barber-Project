"use client";
import { useState } from "react";
import Image from "next/image";

export default function Eventos() {
  // Lista de imágenes de eventos
  const eventos = [
    "/images/EVENTO-1.jpg",
    "/images/EVENTO-2.jpg",
    "/images/EVENTO-3.jpg",
    "/images/EVENTO-4.jpg",
  ];

  const [indice, setIndice] = useState(0);

  const prev = () => {
    setIndice((prevIndex) => (prevIndex === 0 ? eventos.length - 1 : prevIndex - 1));
  };

  const next = () => {
    setIndice((prevIndex) => (prevIndex === eventos.length - 1 ? 0 : prevIndex + 1));
  };

  return (
   <section style={{ textAlign: "center", margin: "40px 0" }}>
  <h2>Eventos</h2>

  <div style={{
    position: "relative",
    width: "90%",        // ancho del slider
    maxWidth: "600px",   // ancho máximo en escritorio
    margin: "auto",
  }}>
    <Image
      src={eventos[indice]}
      alt={`Evento ${indice + 1}`}
      width={600}          // valor base en px
      height={400}         // valor base en px
      style={{ width: "100%", height: "auto", borderRadius: "12px" }}
    />

    {/* Flecha izquierda */}
    <button
      onClick={prev}
      style={{
        position: "absolute",
        top: "50%",
        left: "-25px",
        transform: "translateY(-50%)",
        background: "#fff",
        border: "none",
        borderRadius: "50%",
        padding: "10px",
        cursor: "pointer",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      }}
    >
      &#8592;
    </button>

    {/* Flecha derecha */}
    <button
      onClick={next}
      style={{
        position: "absolute",
        top: "50%",
        right: "-25px",
        transform: "translateY(-50%)",
        background: "#fff",
        border: "none",
        borderRadius: "50%",
        padding: "10px",
        cursor: "pointer",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      }}
    >
      &#8594;
    </button>
  </div>
</section>

  );
}
