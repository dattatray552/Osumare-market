import { lazy, Suspense } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";

// Everything below the first screen is loaded only when the page needs it.
// This keeps the first download small, so the page opens faster.
const Services = lazy(() => import("./components/Services.jsx"));
const Process = lazy(() => import("./components/Process.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));
const Footer = lazy(() => import("./components/Footer.jsx"));

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Suspense fallback={<p className="loading" role="status">Loading…</p>}>
          <Services />
          <Process />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
