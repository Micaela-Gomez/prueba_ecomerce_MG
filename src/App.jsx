import {BrowserRouter as Router, Routes, Route} from "react-router-dom" 
import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/about" element={<h1>About</h1>} />
        <Route path="/contact" element={<h1>Contac</h1>} />
      </Routes>
    </Router>
  );
};

export default App;
