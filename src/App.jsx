import Navbar from "./componentes/Navbar";
import Hero from "./componentes/Hero";
import Card from "./componentes/Card";
import Footer from "./componentes/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="cards">
        <Card
          nombre="Tacones Elegance"
          precio="49.99"
          descripcion="Diseño moderno ideal para eventos."
        />

        <Card
          nombre="Sneakers Urban"
          precio="39.99"
          descripcion="Comodidad para el día a día."
        />

        <Card
          nombre="Botines Premium"
          precio="59.99"
          descripcion="Perfectos para un look elegante."
        />
      </div>

      <Footer />
    </>
  );
}

export default App;4

  