import "./App.css";
import MainView from "./views/MainView";
import GeneralView from "./views/GeneralView";
import GalleryView from "./views/GalleryView";
import BuildView from "./views/BuildView";
import Travel from "./Travel";
import { BrowserRouter, Navigate, Route, useLocation } from "react-router-dom";

/** The gallery used to be at /make. Links to a collection or a photo still work. */
function Moved() {
  const { pathname, search } = useLocation();
  return <Navigate to={{ pathname: pathname.replace(/^\/make/, "/gallery"), search }} replace />;
}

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
        <Route path="/build" element={<BuildView />} />
        <Route path="/gallery" element={<GalleryView />} />
        <Route path="/gallery/:slug" element={<GalleryView />} />
        <Route path="/make/*" element={<Moved />} />
        <Route path="/blog/*" element={<Navigate to="/gallery" replace />} />
      </Travel>
    </BrowserRouter>
  );
}

export default App;
