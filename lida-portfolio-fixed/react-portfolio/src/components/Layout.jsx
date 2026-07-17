import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

function Layout() {
  const location = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll to top of the page whenever the route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Show/hide the scroll-to-top button based on scroll position
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <a
        href="#header"
        onClick={scrollToTop}
        id="scroll-top"
        className={`scroll-top d-flex align-items-center justify-content-center ${showScrollTop ? "active" : ""}`}
      >
        <i className="bi bi-arrow-up-short"></i>
      </a>
    </>
  );
}

export default Layout;
