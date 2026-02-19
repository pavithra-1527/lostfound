import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import SearchTemp from "./pages/SearchTemp";

import ItemDetails from "./pages/ItemDetails";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar navbar-dark bg-dark p-3">

        <Link to="/" className="navbar-brand">
          Lost & Found
        </Link>

        <div>
          <Link to="/report-lost" className="btn btn-danger me-2">
            Report Lost
          </Link>

          <Link to="/report-found" className="btn btn-success me-2">
            Report Found
          </Link>

          <Link to="/search" className="btn btn-primary">
            Search
          </Link>
        </div>

      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/report-lost" element={<ReportLost />} />

        <Route path="/report-found" element={<ReportFound />} />

        <Route path="/SearchTemp" element={<SearchTemp />} />

        <Route path="/item/:id" element={<ItemDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
