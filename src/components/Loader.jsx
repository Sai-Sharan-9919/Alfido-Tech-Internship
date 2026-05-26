const Loader = () => (
  <div style={{ textAlign: 'center', margin: '50px 0' }}>
    <div style={{ display: 'inline-block', width: '30px', height: '30px', border: '4px solid #f3f3f3', borderTop: '4px solid #007bff', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
    <p style={{ color: '#555', marginTop: '10px' }}>Querying Storage Clusters...</p>
    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
  </div>
);
export default Loader;