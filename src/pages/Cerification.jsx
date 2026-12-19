
import '../style/Page.css';

function Certification() {
  const certificates = [
    {
      title: 'Web Development',
      organization: 'Training / Certification Provider',
      year: '2026',
      description: 'Knowledge and skills in building web applications.'
    },
    {
      title: 'JavaScript Programming',
      organization: 'Training / Certification Provider',
      year: '2026',
      description: 'Fundamentals of JavaScript and programming concepts.'
    },
    {
      title: 'Information Technology',
      organization: 'Training / Certification Provider',
      year: '2026',
      description: 'Technical knowledge and IT-related competencies.'
    }
  ];

  return (
    <div className="page-container inner-page">
      <div className="page-heading">
        <p className="section-label">MY ACHIEVEMENTS</p>
        <h1>Certifications</h1>
        <p>Certificates, training programs, and professional development.</p>
      </div>

      <div className="card-grid">
        {certificates.map((item, index) => (
          <div className="portfolio-card" key={index}>
            <div className="card-icon">🏆</div>
            <span className="card-year">{item.year}</span>
            <h2>{item.title}</h2>
            <h4>{item.organization}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certification;
