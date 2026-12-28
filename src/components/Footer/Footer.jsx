import { Link } from "react-router";
import Container from "../Container/container";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <div className="footer_inner">
          <div className="footer_brand">
            <Link to="/" className="brand">
              nullspace
            </Link>
            <p className="footer_tagline">
              Thoughts, notes, and experiments written in the quiet.
            </p>
          </div>

          <div className="footer_columns">
            <div className="footer_column">
              <h3>Explore</h3>
              <Link to="/">Home</Link>
              <Link to="/posts">All Posts</Link>
              <Link to="/about">About</Link>
            </div>

            <div className="footer_column">
              <h3>Connect</h3>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer">
                X / Twitter
              </a>
              <a href="mailto:hello@example.com">Email</a>
            </div>
          </div>
        </div>

        <div className="footer_bottom">
          <p>&copy; {year} nullspace. All rights reserved.</p>
          <p>Built with React, Redux, and Appwrite.</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
