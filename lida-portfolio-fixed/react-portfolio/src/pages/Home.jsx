import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import profile from "../data/profile";

function Home() {
  const typedRef = useRef(null);

  useEffect(() => {
    let typed;
    if (window.Typed && typedRef.current) {
      typed = new window.Typed(typedRef.current, {
        strings: profile.titles,
        loop: true,
        typeSpeed: 60,
        backSpeed: 30,
        backDelay: 1500,
      });
    }
    return () => typed && typed.destroy();
  }, []);

  return (
    <section id="hero" className="hero section dark-background">
      <img src="/assets/img/testing_1.jpg" alt="" className="testing_1" />
      <div className="container">
        <h2>{profile.name}</h2>
        <p>
          I'm <span ref={typedRef} className="typed"></span>
          <span
            className="typed-cursor typed-cursor--blink"
            aria-hidden="true"
          ></span>
        </p>
        <p className="pt-3">
          <Link to="/about" className="btn btn-outline-light me-2">
            About Me
          </Link>
          <Link to="/contact" className="btn btn-light">
            Get In Touch
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Home;
