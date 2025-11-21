import "../styles/navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">EventApp</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create Event</Link>
      </div>
    </nav>
  );
}
