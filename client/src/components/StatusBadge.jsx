import { statusLabel } from '../utils/constants';

export default function StatusBadge({ status }) {
  return (
    <span className={`badge badge-${status}`}>
      <span className={`status-dot fill-${status}`} style={{ width: 6, height: 6 }} aria-hidden="true" />
      {statusLabel(status)}
    </span>
  );
}
