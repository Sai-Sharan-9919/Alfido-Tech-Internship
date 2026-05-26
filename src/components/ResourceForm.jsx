import { useState, useEffect } from 'react';

const ResourceForm = ({ initialData, onSubmit, submitButtonText }) => {
  const [formData, setFormData] = useState({ title: '', description: '' });

  useEffect(() => {
    if (initialData) {
      setFormData({ title: initialData.title || '', description: initialData.description || '' });
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Please complete all form fields.');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '500px', background: '#f9f9f9', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>Resource Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
          placeholder="e.g. Analytics Data Token"
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px', minHeight: '100px' }}
          placeholder="Provide data details..."
        />
      </div>
      <button type="submit" style={{ padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
        {submitButtonText}
      </button>
    </form>
  );
};

export default ResourceForm;