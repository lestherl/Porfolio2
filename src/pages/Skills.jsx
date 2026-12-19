
import '../style/Page.css';

function Skills() {
  const technicalSkills = [
    { name: 'JavaScript', level: 'Intermediate', percent: 70 },
    { name: 'React.js', level: 'Intermediate', percent: 70 },
    { name: 'Node.js', level: 'Basic', percent: 50 },
    { name: 'MongoDB', level: 'Basic', percent: 50 },
    { name: 'HTML & CSS', level: 'Intermediate', percent: 75 },
    { name: 'Git & GitHub', level: 'Basic', percent: 55 }
  ];

  const professionalSkills = [
    'Communication',
    'Problem Solving',
    'Time Management',
    'Adaptability',
    'Teamwork',
    'Attention to Detail'
  ];

  return (
    <div className="page-container inner-page">
      <div className="page-heading">
        <p className="section-label">WHAT I CAN DO</p>
        <h1>My Skills</h1>
        <p>Technical abilities and professional strengths.</p>
      </div>

      <div className="skills-layout">
        <div className="portfolio-card">
          <h2>Technical Skills</h2>

          {technicalSkills.map((skill) => (
            <div className="skill-item" key={skill.name}>
              <div className="skill-info">
                <strong>{skill.name}</strong>
                <span>{skill.level}</span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${skill.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio-card">
          <h2>Professional Skills</h2>

          <div className="professional-skills">
            {professionalSkills.map((skill) => (
              <span className="skill-tag" key={skill}>
                ✓ {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
