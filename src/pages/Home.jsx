
import { Link } from 'react-router';
import '../style/Page.css';

function Home() {
  return (
    <div className="page-container">

      <section className="hero">
        <div className="hero-content">
          <p className="script-text">Hello, I'm</p>
          <h1>Jenny De Chavez</h1>
          <h2>Virtual Assistant </h2>

          <p className="hero-description">
            Organized, reliable, and detail-oriented.
            Passionate about technology, problem-solving,
            and creating meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="mailto:lesther.angeles@email.com" className="primary-btn">
              Let's Work Together
            </a>

            <Link to="/Experience" className="secondary-btn">
              View My Experience →
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-circle">
            <span>JD</span>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div>
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About Me</h2>
          <p>
            I'm Lesther, an aspiring IT professional with an interest
            in web development, virtual assistance, and technology.
            I enjoy learning new tools, solving problems, and
            developing practical solutions.
          </p>

          <Link to="/Education" className="text-link">
            Explore My Background →
          </Link>
        </div>

        <div className="quick-info">
          <div className="info-card">
            <h3>Education</h3>
            <p>BS Information Technology</p>
          </div>

          <div className="info-card">
            <h3>Specialization</h3>
            <p>Web Development</p>
          </div>

          <div className="info-card">
            <h3>Interests</h3>
            <p>Technology & Digital Solutions</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
