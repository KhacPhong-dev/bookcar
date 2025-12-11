import { BrowserRouter, Routes, Route } from "react-router-dom";

import Garage from "./pages_garage/Garage";
import Footer from "./footer/footer";
import BusStationPage from "./page_BusStation/BusStation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/busstation" element={<BusStationPage />} />
        <Route path="/garage" element={<Garage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
