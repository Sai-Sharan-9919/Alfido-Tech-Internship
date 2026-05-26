import { useNavigate } from 'react-router-dom';
import { createResource } from '../services/api';
import ResourceForm from '../components/ResourceForm';

const Create = () => {
  const navigate = useNavigate();

  const handleCreate = async (formData) => {
    await createResource(formData);
    navigate('/');
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Create New Resource Record</h2>
      <ResourceForm onSubmit={handleCreate} submitButtonText="Commit Record" />
    </div>
  );
};

export default Create;