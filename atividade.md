useState: serve para guardar um valor dentro do componente e permite que ele mude.

import { useState } from "react";
export default function Contador() {
  const [numero, setNumero] = useState(0);
  return (
    <div>
      <p>{numero}</p>
      <button onClick={() => setNumero(numero + 1)}>
        Aumentar
      </button>
    </div>
  );
} 

useEfecct: serve para rodar código quando algo acontece.

import { useState, useEffect } from "react";
export default function Exemplo() {
const [numero, setNumero] = useState(0);

  useEffect(() => {
    console.log("O número mudou:", numero);
  }, [numero]);

  return (
    <button onClick={() => setNumero(numero + 1)}>
      Clique: {numero}
    </button>
  );
}
