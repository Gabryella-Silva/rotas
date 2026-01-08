import './Perfil.css';
import { useState } from 'react';
import user from "../../assets/user.jpg"

export default function Perfil(){

    //responsavel por controlar os detalhes do perfil
    const [mostrarPerfil, setMostrarPerfil] = useState(false);

    //mudança dos resultados verdadeiros e falsos
    function verPerfil(){
        setMostrarPerfil(!mostrarPerfil)
    }

    return(
        <div className='perfil'>
        {/* imagem */}
         <img className='perfil-foto' src={user} alt="foto de usuario" />
        
        <p className='perfil-nome'>
            <span> Gabryella Silva </span>
             </p>

             <p className='perfil-descricao'> 
                <span> Desenvolvedora Front-End </span>
             </p>

             
          {/* renderização condicional, mostrar perfil caso seja true */}
         {mostrarPerfil && (
            <div className='perfil-detalhes'>
                <p>gabryella@gmail.com</p>
                <p> Recife - Pe </p>
                <p> React | CSS | TypeScript </p>
            </div>
         )}
                {/* botao dispara a funçao ver perfil */}
             <button className="perfil-botao" onClick={verPerfil}> 
                {/* texto do botao muda de acordo com o estado */}
                {mostrarPerfil ? "Ocultar perfil" : "Ver perfil"}

             </button>
        
        </div>
    )
}