import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import ApplicationForm from '../components/ApplicationForm';
import { ArrowLeftIcon } from '../components/Icons';

export default function NewApplicationPage() {
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    await api.createApplication(values);
    navigate('/applications');
  };

  return (
    <>
      <div>
        <Link to="/applications" className="back-link">
          <ArrowLeftIcon />
          <span>Back to applications</span>
        </Link>
        <h1>Add application</h1>
      </div>
      <ApplicationForm submitLabel="Save application" onSubmit={handleSubmit} />
    </>
  );
}
