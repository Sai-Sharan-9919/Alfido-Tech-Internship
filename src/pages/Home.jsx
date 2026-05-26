import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getResources, deleteResource } from '../services/api';
import Loader from '../components/Loader';

const Home = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await getResources();
    setResources(data);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this analytics item?')) {
      await deleteResource(id);
      setResources(resources.filter(item => item.id !== id));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2>System Resource Registry</h2>
        <Link to="/create" style={{ padding: '10px 20px', background: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
          + Add Resource
        </Link>
      </div>

      {resources.length === 0 ? (
        <p style={{ color: '#666' }}>No records present in current browser environment.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {resources.map((item) => (
            <div key={item.id} style={{ padding: '20px', border: '1px solid #eee', borderRadius: '6px', background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: '0 0 8px 0', color: '#333' }}>{item.title}</h4>
                <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{item.description}</p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to={`/edit/${item.id}`} style={{ padding: '6px 12px', background: '#ffc107', color: 'black', textDecoration: 'none', borderRadius: '4px', fontSize: '14px' }}>
                  Edit
                </Link>
                <button onClick={() => handleDelete(item.id)} style={{ padding: '6px 12px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;