import { BrowserRouter, Route, Routes } from "react-router";
import { AboutPage } from "../features/about/pages/AboutPage";
import { HomePage } from "../features/home/pages/HomePage";
import { NotFoundPage } from "../features/not-found/pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
