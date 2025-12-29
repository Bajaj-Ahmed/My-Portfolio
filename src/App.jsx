import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import { ColorProvider } from "./context/ColorContext";
import ColorPicker from "./components/ColorPicker";

function App() {
  return (
    <ColorProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <ColorPicker />
    </ColorProvider>
  );
}

export default App;
