
import '../style/Page.css';

function Education() {
  return (
    <div className="page-container inner-page">
      <div className="page-heading">
        <p className="section-label">MY ACADEMIC JOURNEY</p>
        <h1>Education</h1>
        <p>My educational background and learning journey.</p>
      </div>

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="portfolio-card">
            <span className="card-year">2023 - Present</span>
            <h2>Bachelor of Science in Information Technology</h2>
            <h4>Your College / University Name</h4>
            <p>
              Currently pursuing a degree in Information Technology,
              developing knowledge in programming, web development,
              database management, and information systems.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="portfolio-card">
            <span className="card-year">Previous Years</span>
            <h2>Senior High School</h2>
            <h4>Your Previous School</h4>
            <p>
              Completed senior high school education and developed
              foundational academic and communication skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
