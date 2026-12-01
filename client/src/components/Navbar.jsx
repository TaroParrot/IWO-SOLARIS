import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">-Solaris- IWO</Link>

      <nav className="nav-right">
        <NavLink to="/about" className="nav-link">About</NavLink>
        <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
        {!loading && user ? (
          <button onClick={handleLogout} className="btn btn-outline btn-small">Log out</button>
        ) : (
          <>
            <NavLink to="/login" className="nav-link">Login</NavLink>
            <Link to="/signup" className="btn btn-solid btn-small">Sign up</Link>
          </>
        )}
      </nav>
    </header>
  );
}