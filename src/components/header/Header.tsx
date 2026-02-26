import { jwtDecode } from "jwt-decode";
import { useNavigate } from "@tanstack/react-router";
import "./Header.css";
import { useAuthStore } from "../../store/authStore";

interface MyTokenPayload {
  _id: string;
  type: string;
}
export const Header = () => {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  let userId = "Utilisateur inconnu";
  let userType = "Type inconnu";

  if (token) {
    try {
      const decoded = jwtDecode<MyTokenPayload>(token);

      console.log("Contenu de mon token :", decoded);

      if (decoded._id && decoded.type) {
        userId = decoded._id;
        userType = decoded.type;
      }
    } catch (error) {
      console.error("Impossible de lire le token", error);
    }
  }
  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };
  return (
    <header className="retro-container p-4 mb-6 flex justify-between items-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <h1 id="header-title">FUZZY FUNICULAR</h1>
      <p id="header-subtitle">
        Bienvenue sur le site {userId} ({userType})
      </p>
      <button
        onClick={handleLogout}
        className="bg-[#c0c0c0] border-2 font-bold py-1 px-3 cursor-pointer active:border-inset"
      >
        Déconnexion
      </button>
    </header>
  );
};
