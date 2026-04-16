import { useState } from "react";
import "./App.css";
import Footer from "./components/footer";
import Regards from "./components/regards";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Regards nameRegards="rogerio3" id="2"/>
        <session>
          <h1>Bem vindo ao sistema de avaliação da a3</h1>
        </session>
        <section>
          <p className="p">Todas as avaliações estão prontos</p>
        </section>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <Footer />
      </div>
    </>
  );
}

export default App;
