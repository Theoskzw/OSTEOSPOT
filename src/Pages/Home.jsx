import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="home-container">

      <div className="top-actions">
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="hero-text">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Fracture Detection
      </motion.h1>

      <p>
        Upload X-ray images and detect bone fractures
      </p>

        <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate("/detect")}
      >
        Start Detection
      </motion.button>
    </div>
    {/* <motion.div
        className="hero-visual"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        🦴
      </motion.div> */}
    </div>
  );
}
