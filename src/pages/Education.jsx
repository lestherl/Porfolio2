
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
            <span className="card-year">2022 - 2027</span>
            <h2>Bachelor of Science in Accountancy</h2>
            <h4>Mala Business College</h4>
            <p>
              Graduated with a degree in Accountancy, gaining
  foundational knowledge in financial management,
  bookkeeping, accounting principles, and financial
  documentation. Developed strong analytical skills,
  attention to detail, and organizational abilities
  that support administrative and virtual assistance work.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="portfolio-card">
            <span className="card-year">2020-2022</span>
            <h2>Senior High School</h2>
            <h4>Ema Emits College Phiilippines</h4>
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
