import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FileUpload from "../Components/FileUpload";
import { motion, AnimatePresence } from "framer-motion";
import "./Detect.css";

export default function Detect() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleDetect = () => {
    if (!file) return;

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setLoading(false);
      setResult("failed");
    }, 2500);
  };

  return (
    <div className="detect-page">
      <div className="top-actions">
        <button className="home-btn" onClick={() => navigate("/home")}>
          Home
        </button>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <motion.div
        className="detect-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Detect Fracture</h1>
        <p>Upload an X-ray image for fracture analysis</p>
      </motion.div>

      <motion.div className="detect-card">
        <FileUpload onFileSelect={setFile} />

        <motion.button
          className="detect-btn"
          onClick={handleDetect}
          disabled={!file || loading}
          whileHover={{ scale: 1.05 }}
        >
          Detect Fracture
        </motion.button>

        <AnimatePresence>
          {loading && (
            <div className="loader-wrapper">
              <div className="circular-loader"></div>
              <p>Analyzing X-ray...</p>
            </div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {result && (
            <motion.div className="result-box failed">
               Detection Failed
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
