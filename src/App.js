import { BrowserRouter, Routes, Route } from "react-router-dom";

import Menu from "./components/menu/Menu";
import Home from "./strona/Home/Home";
import Gallery from "./strona/Gallery/Gallery";
import Ja from "./strona/Ja/Ja";
import Kontakt from "./strona/Kontakt/Kontakt";

function App() {
  return (
    <BrowserRouter>
      <Menu />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galeria" element={<Gallery />} />
        <Route path="/ja" element={<Ja />} />
        <Route path="/kontakt" element={<Kontakt />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;