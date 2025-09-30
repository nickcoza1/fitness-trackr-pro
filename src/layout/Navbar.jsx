import { NavLink } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"

export default function Navbar() {
  const { token, logout } = useAuth()

  const linkStyle = ({ isActive }) => ({
    marginRight: "1rem",
    textDecoration: isActive ? "underline" : "none",
    fontWeight: isActive ? "bold" : "normal",
    cursor: "pointer",
  })

  return (
    <header>
      <p>Fitness Trackr</p>
      <nav>
        <NavLink to="/activities" style={linkStyle}>
          Activities
        </NavLink>
        {token ? (
          <a onClick={logout} style={{ cursor: "pointer" }}>
            Log out
          </a>
        ) : (
          <>
            <NavLink to="/register" style={linkStyle}>
              Register
            </NavLink>
            <NavLink to="/login" style={linkStyle}>
              Login
            </NavLink>
          </>
        )}
      </nav>
    </header>
  )
}
