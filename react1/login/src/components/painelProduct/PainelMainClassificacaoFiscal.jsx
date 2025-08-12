import { useState } from "react";
import "./PainelMainClassificacaoFiscal.css";
import { GrEdit } from "react-icons/gr";
import { MdDeleteForever } from "react-icons/md";



const PainelMainClassificacaoFiscal = () => {
    const [ncmField, setNcmField] = useState("");
    const [cfopField, setCfopField] = useState("");
    const [cestField, setCestField] = useState("");
    const [cstIcmsField, setCstIcmsField] = useState("");
    const [aliquotaIcmsField, setAliquotaIcmsField] = useState("");
    const [cstPisField, setCstPisField] = useState("");
    const [aliquotaPisField, setAliquotaPisField] = useState("");
    const [cstCofinsField, setCstCofinsField] = useState("");
    const [aliquotaCofinsField, setAliquotaCofinsField] = useState("");
    const [pesquisarClassificacaoFiscal, setPesquisarClassificacaoFiscal] = useState("");

    const classificacoesFiscais = [
        { ncm: "94036000", cfop: "5102", cest: "28.038.00", cstIcms: "00", aliquotaIcms: 18.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "84713019", cfop: "6108", cest: "21.123.00", cstIcms: "20", aliquotaIcms: 12.00, cstPis: "50", aliquotaPis: 0.65, cstCofins: "50", aliquotaCofins: 3.00 },
        { ncm: "22030000", cfop: "5405", cest: "03.001.00", cstIcms: "40", aliquotaIcms: 0.00, cstPis: "06", aliquotaPis: 0.00, cstCofins: "06", aliquotaCofins: 0.00 },
        { ncm: "39269090", cfop: "5101", cest: "28.036.00", cstIcms: "10", aliquotaIcms: 7.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "87032390", cfop: "6101", cest: "21.050.00", cstIcms: "12", aliquotaIcms: 18.00, cstPis: "04", aliquotaPis: 0.00, cstCofins: "04", aliquotaCofins: 0.00 },
        { ncm: "85044040", cfop: "5102", cest: "21.099.00", cstIcms: "00", aliquotaIcms: 18.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "30049099", cfop: "6108", cest: "13.002.00", cstIcms: "40", aliquotaIcms: 0.00, cstPis: "06", aliquotaPis: 0.00, cstCofins: "06", aliquotaCofins: 0.00 },
        { ncm: "85030010", cfop: "5403", cest: "21.088.00", cstIcms: "20", aliquotaIcms: 12.00, cstPis: "50", aliquotaPis: 0.65, cstCofins: "50", aliquotaCofins: 3.00 },
        { ncm: "64041900", cfop: "5102", cest: "22.001.00", cstIcms: "00", aliquotaIcms: 17.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "90189099", cfop: "6107", cest: "12.004.00", cstIcms: "40", aliquotaIcms: 0.00, cstPis: "06", aliquotaPis: 0.00, cstCofins: "06", aliquotaCofins: 0.00 },
        { ncm: "73089010", cfop: "5101", cest: "21.045.00", cstIcms: "10", aliquotaIcms: 12.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "02013000", cfop: "5405", cest: "01.001.00", cstIcms: "30", aliquotaIcms: 7.00, cstPis: "04", aliquotaPis: 0.00, cstCofins: "04", aliquotaCofins: 0.00 },
        { ncm: "49019900", cfop: "6108", cest: "21.120.00", cstIcms: "00", aliquotaIcms: 18.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "48191000", cfop: "5102", cest: "21.066.00", cstIcms: "00", aliquotaIcms: 12.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "18069000", cfop: "6101", cest: "17.011.00", cstIcms: "20", aliquotaIcms: 7.00, cstPis: "50", aliquotaPis: 0.65, cstCofins: "50", aliquotaCofins: 3.00 },
        { ncm: "10063021", cfop: "5401", cest: "10.002.00", cstIcms: "40", aliquotaIcms: 0.00, cstPis: "06", aliquotaPis: 0.00, cstCofins: "06", aliquotaCofins: 0.00 },
        { ncm: "04061010", cfop: "5102", cest: "07.001.00", cstIcms: "10", aliquotaIcms: 12.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "69089000", cfop: "6102", cest: "21.055.00", cstIcms: "12", aliquotaIcms: 18.00, cstPis: "04", aliquotaPis: 0.00, cstCofins: "04", aliquotaCofins: 0.00 },
        { ncm: "32081010", cfop: "5405", cest: "16.004.00", cstIcms: "00", aliquotaIcms: 17.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 },
        { ncm: "85414021", cfop: "5101", cest: "21.112.00", cstIcms: "20", aliquotaIcms: 12.00, cstPis: "50", aliquotaPis: 0.65, cstCofins: "50", aliquotaCofins: 3.00 },
        { ncm: "30043929", cfop: "6108", cest: "13.005.00", cstIcms: "40", aliquotaIcms: 0.00, cstPis: "06", aliquotaPis: 0.00, cstCofins: "06", aliquotaCofins: 0.00 },
        { ncm: "85285990", cfop: "5102", cest: "21.090.00", cstIcms: "00", aliquotaIcms: 18.00, cstPis: "01", aliquotaPis: 1.65, cstCofins: "01", aliquotaCofins: 7.60 }
    ]

    return (
        <div className="containerClassificacaoFiscal">
            <form>
                <fieldset>
                    <legend>Classificação Fiscal</legend>

                    <div className="form-container">
                        <div className="form-group">
                            <label>NCM</label>
                            <input
                                value={ncmField}
                                type="text"
                                placeholder="NCM"
                                onChange={(e) => setNcmField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>CFOP</label>
                            <input
                                value={cfopField}
                                type="text"
                                placeholder="CFOP"
                                onChange={(e) => setCfopField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>CEST</label>
                            <input
                                value={cestField}
                                type="text"
                                placeholder="CEST"
                                onChange={(e) => setCestField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>CST ICMS</label>
                            <input
                                value={cstIcmsField}
                                type="text"
                                placeholder="CST ICMS"
                                onChange={(e) => setCstIcmsField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Alíquota ICMS (%)</label>
                            <input
                                value={aliquotaIcmsField}
                                type="number"
                                step="0.01"
                                placeholder="Alíquota ICMS"
                                onChange={(e) => setAliquotaIcmsField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>CST PIS</label>
                            <input
                                value={cstPisField}
                                type="text"
                                placeholder="CST PIS"
                                onChange={(e) => setCstPisField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Alíquota PIS (%)</label>
                            <input
                                value={aliquotaPisField}
                                type="number"
                                step="0.01"
                                placeholder="Alíquota PIS"
                                onChange={(e) => setAliquotaPisField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>CST COFINS</label>
                            <input
                                value={cstCofinsField}
                                type="text"
                                placeholder="CST COFINS"
                                onChange={(e) => setCstCofinsField(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Alíquota COFINS (%)</label>
                            <input
                                value={aliquotaCofinsField}
                                type="number"
                                step="0.01"
                                placeholder="Alíquota COFINS"
                                onChange={(e) => setAliquotaCofinsField(e.target.value)}
                            />
                        </div>

                    </div>

                    <div className="form-actions">
                        <button>Cadastrar</button>
                    </div>
                </fieldset>
            </form>

            <div className="tableListClassificacaoFiscal">
                <input type="text" placeholder="Pesquisar" className='pesquisar' value={pesquisarClassificacaoFiscal} onChange={(e) => setPesquisarClassificacaoFiscal(e.target.value)}/>
                <div className="containerTable">
                    <table>
                        <thead>
                            <tr>
                                <th>NCM</th>
                                <th>CFOP</th>
                                <th>ICMS(%)</th>
                                <th>PIS(%)</th>
                                <th>COFINS(%)</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                            {classificacoesFiscais.map((valor)=>(
                                        <tr>
                                            <th>{valor.ncm}</th>
                                            <th>{valor.cfop}</th>
                                            <th>{valor.cstIcms}</th>
                                            <th>{valor.cstPis}</th>
                                            <th>{valor.cstCofins}</th>
                                            <th> <GrEdit/> <MdDeleteForever/> </th>
                                        </tr>
                                    ))}
                    </table>
                </div>
            </div>  
        </div>
    );
};

export default PainelMainClassificacaoFiscal;