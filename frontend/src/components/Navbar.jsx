import { Link } from "react-router"
import { useAuth } from "../context/AuthContext"

function Navbar() {
  const { logout, user } = useAuth()
  return (
    <nav>
      <Link to="/">Homepage</Link>
      <Link to="/entries">All Entries</Link>
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/my-entries">My Entries</Link>
          <Link to="/entries/create">Create Entry</Link>
          {user.role === "admin" ? <Link to="/admin">Admin</Link> : null}
          <button onClick={logout}>Sign Out</button>
        </>
      ) : (
        <>
          <Link to="/sign-up">Sign Up</Link>
          <Link to="/sign-in">Sign In</Link>
        </>
      )}
    </nav>
  )
}

export default Navbar
