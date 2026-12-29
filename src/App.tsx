import "./App.css";
import MainView from "./views/MainView";
import GeneralView from "./views/GeneralView";
import MakeView from "./views/MakeView";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="font-rasa">
              <MainView />
            </div>
          }
        />
        <Route path="/general" element={<GeneralView />} />
        <Route path="/make" element={<MakeView />} />
        <Route path="/make/:slug" element={<MakeView />} />
        <Route path="/blog/*" element={<Navigate to="/make" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
