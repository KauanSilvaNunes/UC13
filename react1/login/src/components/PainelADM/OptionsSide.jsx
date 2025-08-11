import "./OptionsSide.css"
import { useState } from "react";

  
const OptionsSide = ({setActioPainel}) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleBar = () => {
    setIsOpen(!isOpen)
  }

    function handleClick(painel){
      setActioPainel(painel)
    }
  
  return (
    <div id="barra" onClick={toggleBar} style={{width: isOpen ? '150px' : '40px'}}>
        <ul>
            <li onClick={()=>handleClick("relatorio")}><span class="material-icons">bar_chart</span> <span class="texto">Relatório</span></li>
            <li onClick={()=>handleClick("produto")}><span class="material-icons">inventory_2</span> <span class="texto">Produtos</span></li>
            <li onClick={()=>handleClick("usuario")}><span class="material-icons">account_circle</span> <span class="texto">Usuarios</span></li>
            <li><span class="material-icons">logout</span> <span class="texto">Logout</span></li>

        </ul>
    </div>
  );
};

export default OptionsSide