import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login"
import Home from "./Pages/Home";
import Detect from "./Pages/Detect";
import ProtectedRoute from "./Components/ProtectedRoute";
import "./App.css"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/detect"
          element={
            <ProtectedRoute>
              <Detect />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
