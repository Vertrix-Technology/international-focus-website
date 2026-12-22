import { BrowserRouter, Route, Routes } from "react-router";
import { HomePage } from "../features/home/pages/HomePage";
import { NotFoundPage } from "../features/not-found/pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
