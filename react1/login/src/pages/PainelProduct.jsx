import { React, useState } from 'react'
import MenuBar from '../components/painelEstoque/MenuBar'
import PainelMainClassificacaoFiscal from '../components/painelEstoque/PainelMainClassificacaoFiscal'
import PainelADDProdutos from '../components/painelEstoque/PainelADDProdutos'
import PainelMainFornecedor from '../components/painelEstoque/PainelFornecedores'
import PainelMainNotaFiscal from '../components/painelEstoque/PainelMainNotaFiscal'
import PainelMainConsulta from '../components/painelEstoque/PainelMainConsulta'
import PainelMainEntrada from '../components/painelEstoque/PainelEntrada'

const PainelProduct = () => {

    const [actionPainelProduct, setActioPainelProduct] = useState("classificacaoFiscal")


    const painelsProduct={
        classificacaoFiscal:(<PainelMainClassificacaoFiscal/>),
        addProdutos:(<PainelADDProdutos/>),
        fornecedores:(<PainelMainFornecedor/>),
        notaFiscal:(<PainelMainNotaFiscal/>),
        entrada:(<PainelMainEntrada/>),
        consulta:(<PainelMainConsulta/>),
        relatorio:(<div>
            <h1>Tela Relatório</h1>
        </div>)
    }

  return (
    <div>
        <nav className='headerMenu'>
            <MenuBar setActioPainelProduct={setActioPainelProduct}/>
            <hr />
            <div>

            </div>
            {painelsProduct[actionPainelProduct] || painelsProduct.classificacaoFiscal}
        </nav>


    </div>
  )
}

export default PainelProduct