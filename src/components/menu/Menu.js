import "./Menu.css";
import { NavLink } from "react-router-dom";

function Menu() {
  return (
    <nav>
      <NavLink to="/">Strona główna</NavLink>
      <NavLink to="/galeria">Galeria</NavLink>
      <NavLink to="/ja">Informacje o mnie</NavLink>
      <NavLink to="/kontakt">Kontakt</NavLink>
    </nav>
  );
}

export default Menu;