
import { Link } from 'react-router';
import '../style/Page.css';

function Experience() {
  const projects = [
    {
      title: 'ResiKon',
      category: 'Full-Stack Web & Mobile Development',
      description:
        'A Barangay Demographics and Emergency Access Portal developed to manage resident information, demographic records, and emergency reporting.',
      technologies: 'React, Node.js, Express, MongoDB'
    },
    {
      title: 'Inventory Management System',
      category: 'Web Application Development',
      description:
        'An inventory application focused on managing product records, stock information, and inventory transactions.',
      technologies: 'JavaScript, React, REST APIs'
    },
    {
      title: 'Portfolio Website',
      category: 'Personal Project',
      description:
        'A personal portfolio showcasing skills, educational background, certifications, and development projects.',
      technologies: 'React, CSS, JavaScript'
    }
  ];

  return (
    <div className="page-container inner-page">
      <div className="page-heading">
        <p className="section-label">MY PROFESSIONAL JOURNEY</p>
        <h1>Experience & Projects</h1>
        <p>My practical experience and development projects.</p>
      </div>

      <div className="experience-intro portfolio-card">
        <h2>My Journey in Technology</h2>
        <p>
          As an aspiring IT professional, I continuously improve my
          programming skills through academic work, hands-on projects,
          and practical learning experiences.
        </p>
        <Link to="/Skills" className="text-link">
          Explore My Skills →
        </Link>
      </div>

      <h2 className="sub-heading">Featured Projects</h2>

      <div className="card-grid">
        {projects.map((project, index) => (
          <div className="portfolio-card" key={index}>
            <div className="card-icon">💻</div>
            <span className="card-year">{project.category}</span>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="technology">
              {project.technologies}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
