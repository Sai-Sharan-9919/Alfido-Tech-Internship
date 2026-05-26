import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header style={{ background: '#111', padding: '15px 30px', display: 'flex', gap: '25px', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '18px' }}>Alfido Workspace Portal</Link>
      <Link to="/" style={{ color: '#bbb', textDecoration: 'none', fontSize: '14px' }}>Dashboard</Link>
      <Link to="/create" style={{ color: '#bbb', textDecoration: 'none', fontSize: '14px' }}>New Entry</Link>
    </header>
  );
};

export default Navbar;