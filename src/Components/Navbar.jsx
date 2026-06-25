import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -60 }}
      animate={{ y: 0 }}
    >
      <div className="nav-left">
        <span className="logo">OsteoSpot</span>
      </div>

      <div className="nav-center">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/detect" className="nav-link">Detect</Link>
      </div>

      <div className="nav-right">
        <motion.button
          className="logout-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
        >
          Logout
        </motion.button>
      </div>
    </motion.nav>
  );
}
