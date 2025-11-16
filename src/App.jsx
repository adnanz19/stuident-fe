import { Route, Routes, BrowserRouter } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage";
import { AppLayout } from "./layouts/AppLayout";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
