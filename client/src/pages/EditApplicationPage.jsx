import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import ApplicationForm from '../components/ApplicationForm';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import { ArrowLeftIcon } from '../components/Icons';

export default function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getApplication(id).then(setApplication).catch((err) => setError(err.message));
  }, [id]);

  const handleSubmit = async (values) => {
    await api.updateApplication(id, values);
    navigate('/applications');
  };

  if (error) {
    return (
      <>
        <Alert>{error}</Alert>
        <Link to="/applications" className="back-link">
          <ArrowLeftIcon />
          <span>Back to applications</span>
        </Link>
      </>
    );
  }
  if (!application) return <Spinner />;

  return (
    <>
      <div>
        <Link to="/applications" className="back-link">
          <ArrowLeftIcon />
          <span>Back to applications</span>
        </Link>
        <h1>{application.company}</h1>
        <p className="muted" style={{ marginTop: '0.2rem' }}>{application.role}</p>
      </div>
      <ApplicationForm initial={application} submitLabel="Save changes" onSubmit={handleSubmit} />
    </>
  );
}
