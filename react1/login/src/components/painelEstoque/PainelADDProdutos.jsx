import React, { useState } from 'react';
import "./PainelADDProdutos.css";


const PainelADDProdutos = () => {
    const [descricao, setDescricao] = useState("");
    const [codigoInterno, setCodigoInterno] = useState("");
    const [codigoBarras, setCodigoBarras] = useState("");
    const [unidadeComercial, setUnidadeComercial] = useState("unidade1");
    const [classificacaoFiscal, setClassificacaoFiscal] = useState("");
    const [pesquisarField, setPesquisarField] = useState("");

    const listaClassificacaoFiscal=[
        {ncm:"1234.56.78"},
        {ncm:"2134.23.53"},
        {ncm:"5678.65.79"},
        {ncm:"0987.08.78"},

    ]

    return (
        <div className='containerClassificacaoFiscal'>
            <form>
                <fieldset>
                    <legend>Adicionar Produtos</legend>
                    <div className='form-container'>
                        <div className='form-group'>
                            <label>Descrição</label>
                            <input
                                type="text"
                                placeholder='Descrição'
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                            />
                        </div>

                        <div className='form-group'>
                            <label>Código Interno</label>
                            <input
                                type="text"
                                placeholder='Código Interno'
                                value={codigoInterno}
                                onChange={(e) => setCodigoInterno(e.target.value)}
                            />
                        </div>

                        <div className='form-group'>
                            <label>Código de Barras</label>
                            <input
                                type="text"
                                placeholder='Código de Barras'
                                value={codigoBarras}
                                onChange={(e) => setCodigoBarras(e.target.value)}
                            />
                        </div>

                        <div className='form-group'>
                            <label>Unidade Comercial</label>
                            <select
                                className="DropdownUnidadeComercial"
                                value={unidadeComercial}
                                onChange={(e) => setUnidadeComercial(e.target.value)}
                            >
                                <option value="unidade1">Unidade (UN)</option>
                                <option value="unidade2">Pacote (pc)</option>
                                <option value="unidade3">Caixa</option>
                            </select>
                        </div>

                        <div className='form-group'>
                            <label>Classificação Fiscal</label>
                            <select 
                            value={classificacaoFiscal}
                            onChange={(e) => setClassificacaoFiscal(e.target.value)} 
                            className="pesquisar">
                                {listaClassificacaoFiscal.map((valor,index)=>(
                                    <option key={index}>{valor.ncm}</option>
                                ))}
                                
                            </select>
                        </div>
                    </div>

                    <div className='form-actions'>
                        <button type="submit">Cadastrar Produto</button>
                    </div>
                </fieldset>
            </form>

            <div className='tableListClassificacaoFiscal'>
                <input type="text" placeholder="Pesquisar" className='pesquisar' value={pesquisarField} onChange={(e) => setPesquisarField(e.target.value)}/>
                <table>
                    <thead>
                        <tr>
                            <th>Descrição</th>
                            <th>Código Interno</th>
                            <th>Código de Barras</th>
                            <th>Unidade Comercial</th>
                            <th>Classificação Fiscal</th>
                        </tr>
                    </thead>
                    <tbody>
                        <th>Sabão em Pó</th>
                        <th>21651</th>
                        <th>6546841651-1</th>
                        <th>Caixa</th>
                        <th>NCM</th>
                    </tbody>
                </table>
            </div>

        </div>

    );
};

export default PainelADDProdutos;