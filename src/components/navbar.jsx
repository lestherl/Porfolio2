
import { NavLink } from 'react-router';
import '../style/navbar.css';

function Navbar() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Certification', path: '/Certification' },
    { name: 'Education', path: '/Education' },
    { name: 'Skills', path: '/Skills' },
    { name: 'Experience', path: '/Experience' }
  ];

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <div className="brand-logo">JD</div>
        <div>
          <h2>Jenny Ondoy De Chavez</h2>
          <span>Portfolio</span>
        </div>
      </NavLink>

      <div className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      <a href="mailto:jennydechavez72@email.com" className="hire-btn">
        Hire Me →
      </a>
    </nav>
  );
}

export default Navbar;
