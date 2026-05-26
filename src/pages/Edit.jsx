import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getResourceById, updateResource } from '../services/api';
import ResourceForm from '../components/ResourceForm';
import Loader from '../components/Loader';

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      const data = await getResourceById(id);
      if (data) {
        setResource(data);
      } else {
        navigate('/');
      }
      setLoading(false);
    };
    fetchItem();
  }, [id, navigate]);

  const handleEdit = async (formData) => {
    await updateResource(id, formData);
    navigate('/');
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Modify Resource Config</h2>
      <ResourceForm initialData={resource} onSubmit={handleEdit} submitButtonText="Save Transformations" />
    </div>
  );
};

export default Edit;