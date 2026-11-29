import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import AlbumPage from "./pages/AlbumPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/albums/:slug" element={<AlbumPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}