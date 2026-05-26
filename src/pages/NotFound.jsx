import { Link } from 'react-router-dom';
const NotFound = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h3>404 - Request Path Outside System Bounds</h3>
    <Link to="/">Return to Dashboard</Link>
  </div>
);
export default NotFound;