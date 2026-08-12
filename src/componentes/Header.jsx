import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header({ quantidade }) {
  const navigate = useNavigate();

  function logout() {
    navigate("/");
  }

  return (
    <header className="header-spider">
      <div className="logo-container">
        <h1 className="logo-titulo">
          🕷️ 67 Do Erik 🕸️
        </h1>
        <p className="logo-subtitulo">
          ❖ Spider Edition
        </p>
      </div>

      <nav className="menu-header">
        <button
          className="btn-header"
          onClick={() => navigate("/home")}
        >
          🕷️ Cardápio
        </button>

        <button
          className="btn-header btn-carrinho"
          onClick={() => navigate("/carrinho")}
        >
          🕸️ Carrinho ({quantidade})
        </button>

        <button
          className="btn-header btn-logout"
          onClick={logout}
        >
          ↪ Sair
        </button>
      </nav>
    </header>
  );
}

export default Header;