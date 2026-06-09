import { useState } from "react";

function Card({ nombre, precio, descripcion }) {
  const [mostrar, setMostrar] = useState(false);

  return (
    <div className="card">
      <h3>{nombre}</h3>

      <p className="precio">${precio}</p>

      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? "Ocultar" : "Ver detalles"}
      </button>

      {mostrar && (
        <p>{descripcion}</p>
      )}
    </div>
  );
}

export default Card;