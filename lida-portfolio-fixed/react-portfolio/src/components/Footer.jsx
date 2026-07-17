import profile from "../data/profile";

function Footer() {
  return (
    <footer id="footer" className="footer position-relative light-background">
      <div className="container">
        <div className="copyright text-center">
          <p>
            © <span>Copyright</span> <strong className="px-1 sitename">{profile.name}</strong>{" "}
            <span>All Rights Reserved</span>
          </p>
        </div>
        <div className="credits">
          Built with React &amp; React Router — design based on the iPortfolio template.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
