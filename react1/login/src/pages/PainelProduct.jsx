import { React, useState } from 'react'
import MenuBar from '../components/painelProduct/MenuBar'
import PainelMainClassificacaoFiscal from '../components/painelProduct/PainelMainClassificacaoFiscal'
import PainelADDProdutos from '../components/painelProduct/PainelADDProdutos'
import PainelFornecedores from '../components/painelProduct/PainelFornecedores'

const PainelProduct = () => {

    const [actionPainelProduct, setActioPainelProduct] = useState("classificacaoFiscal")


    const painelsProduct={
        classificacaoFiscal:(<PainelMainClassificacaoFiscal/>),
        addProdutos:(<PainelADDProdutos/>),
        fornecedores:(<PainelFornecedores/>),
        notaFiscal:(<div>
            <h1>Tela Nota Fiscal</h1>
        </div>),
        entrada:(<div>
            <h1>Tela Entrada</h1>
        </div>),
        saida:(<div>
            <h1>Tela Saida</h1>
        </div>),
        estoque:(<div>
            <h1>Tela Estoque</h1>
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