import './Navbar.css';
import {Link} from "react-router-dom";

export function Navbar() {
    return <nav className="navbar">
        <Link to="/">Accueil</Link>
        <Link to="/ajouter-article">Ajouter un article</Link>
    </nav>
}