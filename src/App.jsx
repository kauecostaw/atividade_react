import Saudacao from "./components/Saudacao";
import Perfil from "./components/Perfil";
import Contador from "./components/Contador";
import Interruptor from "./components/Interruptor";

function App() {
  return (
    <div>
      <Saudacao />

      <Perfil nome="Kauan" />
      <Perfil nome="Henrique" />

      <Contador />

      <Interruptor />
    </div>
  );
}

export default App;