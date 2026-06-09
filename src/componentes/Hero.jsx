import { useState } from "react";

function Hero() {
  const [mensaje, setMensaje] = useState(
    "Descubre la colección 2026"
  );

  return (
    <section className="hero">
      <h1>{mensaje}</h1>

      <p>
        Encuentra zapatos elegantes, deportivos y casuales
        para cualquier ocasión.
      </p>

      <button
        onClick={() =>
          setMensaje("¡Obtén 20% de descuento hoy!")
        }
      >
        Ver Promoción
      </button>
    </section>
  );
}

export default Hero;