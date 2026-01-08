import { Link } from "react-router-dom";
import './Header.css'

function Header() {
  return (

      <header className="header">
         <h1> Ensinando Routes </h1>
          <nav>
            <Link className="menu" to="/">Home</Link>
            <Link className="menu" to="/perfil">Perfil</Link>
            <Link  className="menu" to="/sobre">Sobre</Link>
          </nav>
        </header>
        );
      }

export default Header;


