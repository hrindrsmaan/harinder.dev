import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Work from "./components/Work/Work";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Education from "./components/Education/Education";
import BookCall from "./components/BookCall/BookCall";
import Footer from "./components/Footer/Footer";
import { CanonicalUrlManager } from "./hooks/useCanonicalUrl";

import "./styles/globals.css";

function App() {
  return (
    <Router>
      <CanonicalUrlManager />
      <div>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <Hero />
                <Work />
                <Experience />
                <Skills />
                <Education />
                <BookCall />
              </>
            }
          />
          {/* Unknown paths (e.g. the retired /job-tracker) redirect home
              instead of rendering a blank page. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
