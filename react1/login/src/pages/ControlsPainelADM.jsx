import OptionsSide from "../components/PainelADM/OptionsSide"
import "./ControlsPainelADM.css"
import { useState } from "react"
import PainelProduct from "./PainelProduct"

export const ControlsPainelADM = () => {
  
  const [actionPainel, setActioPainel] = useState("relatorio")

  const paineis={
    relatorio:(
      <div className="configPainel">
          <h1>Tela Relatorio</h1>
      </div> 
    ),
    produto:(
      <div className="configPainel">
          <h1 className="titlePage">Produto</h1>
          <PainelProduct/>
          
      </div> 
    ),
    usuario:(
      <div className="configPainel">
          <h1>Tela Usuario</h1>
      </div> 
    )

  }

  return (
    <div className="painel_adm">
      <OptionsSide setActioPainel={setActioPainel}/>
      <div className="painel_container">
        {paineis[actionPainel]||paineis.relatorio}
      </div>
    </div>
  )
}
