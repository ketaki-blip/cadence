import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from './FormField';
import Alert from './Alert';
import { STATUSES } from '../utils/constants';
import { toDateInput } from '../utils/format';
import { ApiError } from '../api/client';

const EMPTY = {
  company: '',
  role: '',
  status: 'applied',
  location: '',
  jobUrl: '',
  salary: '',
  appliedDate: '',
  followUpDate: '',
  notes: '',
};

function fromApplication(app) {
  if (!app) return EMPTY;
  return {
    ...EMPTY,
    ...Object.fromEntries(Object.keys(EMPTY).map((k) => [k, app[k] ?? ''])),
    appliedDate: toDateInput(app.appliedDate),
    followUpDate: toDateInput(app.followUpDate),
  };
}

function validate(values) {
  const errors = {};
  if (!values.company.trim()) errors.company = 'Company is required';
  if (!values.role.trim()) errors.role = 'Role is required';
  if (values.jobUrl.trim()) {
    try {
      const parsed = new URL(values.jobUrl.trim());
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.jobUrl = 'Job URL must start with http:// or https://';
      }
    } catch {
      errors.jobUrl = 'Enter a full URL, e.g. https://example.com/job';
    }
  }
  if (values.appliedDate && values.followUpDate && values.followUpDate < values.appliedDate) {
    errors.followUpDate = 'Follow-up date cannot be before the applied date';
  }
  return errors;
}

export default function ApplicationForm({ initial, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() => fromApplication(initial));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      if (err instanceof ApiError && err.details.length) setErrors(err.fieldErrors);
      setFormError(err.message);
      setSubmitting(false);
    }
  };

  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: errors[name],
  });

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {formError && (
        <div className="form-section" style={{ paddingBottom: 0 }}>
          <Alert>{formError}</Alert>
        </div>
      )}

      <div className="form-section">
        <div className="form-section-title">Role details</div>
        <div className="grid-2">
          <FormField label="Company *" {...field('company')} maxLength={100} placeholder="e.g. Stripe" autoFocus />
          <FormField label="Role *" {...field('role')} maxLength={100} placeholder="e.g. Frontend Engineer" />
          <FormField label="Status" as="select" {...field('status')}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </FormField>
          <FormField label="Location" {...field('location')} maxLength={100} placeholder="e.g. Pune / Remote" />
        </div>
        <FormField label="Job posting URL" type="url" {...field('jobUrl')} placeholder="https://..." />
      </div>

      <div className="form-section">
        <div className="form-section-title">Timeline & compensation</div>
        <div className="grid-2">
          <FormField label="Applied on" type="date" {...field('appliedDate')} />
          <FormField label="Follow up on" type="date" {...field('followUpDate')} />
        </div>
        <FormField label="Salary / CTC" {...field('salary')} maxLength={50} placeholder="e.g. 12 LPA" />
      </div>

      <div className="form-section">
        <div className="form-section-title">Notes</div>
        <FormField
          label="Recruiter, rounds & takeaways"
          as="textarea"
          rows={4}
          maxLength={2000}
          {...field('notes')}
          placeholder="Interview rounds, recruiter contact, questions asked…"
        />
        <div className="char-count">{values.notes.length} / 2000</div>
      </div>

      <div className="form-actions">
        <Link to="/applications" className="btn btn-ghost">Cancel</Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
