import { Link } from "react-router-dom";

// Public landing page.
function Landing() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="landing-decor landing-decor-top">✦</div>
        <h1 className="landing-title">My Little Diary ♡</h1>
        <p className="landing-subtitle">
          A little corner for your thoughts, memories, lessons and everything in between.
        </p>
        <div className="landing-buttons">
          <Link to="/register" className="btn btn-primary">
            Start Writing ♡
          </Link>
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
        </div>
        <div className="landing-decor landing-decor-bottom">✦</div>
      </div>
    </div>
  );
}

export default Landing;
