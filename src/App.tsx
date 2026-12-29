import "./App.css";
import MainView from "./views/MainView";
import GeneralView from "./views/GeneralView";
import MakeView from "./views/MakeView";
import Travel from "./Travel";
import { BrowserRouter, Navigate, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Travel>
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
      </Travel>
    </BrowserRouter>
  );
}

export default App;
