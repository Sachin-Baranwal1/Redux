import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";
import CollectionPage from "./pages/collectionPage";
import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <div className="min-h-screen bg-teal-950">
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>

      <ToastContainer />
    </div>
  );
};

export default App;
