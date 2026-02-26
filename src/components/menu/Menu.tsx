import { Link } from "@tanstack/react-router";
import "./Menu.css";

export const Menu = () => {
  return (
    <nav
      id="menu"
      className="max-w-3xl mx-auto p-6 bg-white  shadow-[8px_8px_0px_0px_#575757] mb-6"
    >
      <ul
        id="menu-list"
        className="list-none m-0 p-0 flex flex-col sm:flex-row justify-center gap-4 sm:gap-10 flex-wrap"
      >
        <li>
          <Link to="/" activeProps={{ className: "active-link" }}>
            Accueil
          </Link>
        </li>
        <li>
          <Link to="/addConference" activeProps={{ className: "active-link" }}>
            Ajouter une Conférence
          </Link>
        </li>
        <li>
          <Link to="/usersList" activeProps={{ className: "active-link" }}>
            Liste des Utilisateur
          </Link>
        </li>
        <li>
          <Link to="/login" activeProps={{ className: "active-link" }}>
            Connexion
          </Link>
        </li>
      </ul>
    </nav>
  );
};
