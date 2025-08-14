import React from 'react';
import "./MenuBar.css";
import { TbTax, TbPackages  } from "react-icons/tb";
import { LuPackagePlus } from "react-icons/lu";
import { FaTruckLoading, FaFileInvoiceDollar  } from "react-icons/fa";
import { GoPackageDependents, GoPackageDependencies  } from "react-icons/go";


const MenuBar = ({setActioPainelProduct}) => {

  return (
    <div className='menuBar'>
        <ul>
            <li onClick={()=>setActioPainelProduct("classificacaoFiscal")}> <TbTax/> Classificação Fiscal</li>
            <li onClick={()=>setActioPainelProduct("addProdutos")}> <LuPackagePlus /> Add Produto</li>
            <li onClick={()=>setActioPainelProduct("fornecedores")}> <FaTruckLoading/> Fornecedores</li> 
            <li onClick={()=>setActioPainelProduct("notaFiscal")}> <FaFileInvoiceDollar/> Nota Fiscal</li>
            <li onClick={()=>setActioPainelProduct("entrada")}><GoPackageDependents/> Entrada</li> 
            <li onClick={()=>setActioPainelProduct("consulta")}><GoPackageDependencies/> Consulta</li>
            <li onClick={()=>setActioPainelProduct("relatorio")}><TbPackages/> Relatório</li>  
        </ul>
    </div>
  )
}

export default MenuBar