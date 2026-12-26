import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { STATUSES } from '../utils/constants';
import { formatDate } from '../utils/format';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import StatusBadge from '../components/StatusBadge';
import CompanyAvatar from '../components/CompanyAvatar';
import {
  AlertIcon,
  AwardIcon,
  BriefcaseIcon,
  CalendarIcon,
  PlusIcon,
  TrendingIcon,
} from '../components/Icons';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [todayLabel] = useState(() =>
    new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    })
  );

  useEffect(() => {
    api.getStats().then(setStats).catch((err) => setError(err.message));
  }, []);

  if (error) return <Alert>{error}</Alert>;
  if (!stats) return <Spinner />;

  const active = stats.counts.applied + stats.counts.interview;
  const responded = stats.counts.interview + stats.counts.offer + stats.counts.rejected;
  const sent = stats.total - stats.counts.wishlist;
  const responseRate = sent ? Math.round((responded / sent) * 100) : 0;
  const overdue = stats.overdueFollowUps || [];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Hi, {user.name.split(' ')[0]}</h1>
          <p className="muted">{todayLabel} · Here is your search at a glance.</p>
        </div>
        <Link to="/applications/new" className="btn btn-primary">
          <PlusIcon size={15} />
          <span>Add application</span>
        </Link>
      </div>

      {stats.total === 0 ? (
        <div className="card empty">
          <div className="empty-icon">
            <BriefcaseIcon size={20} />
          </div>
          <h2>No applications yet</h2>
          <p className="muted">Add your first role to start tracking interviews and follow-ups.</p>
          <Link to="/applications/new" className="btn btn-primary">
            <PlusIcon size={15} />
            <span>Add your first application</span>
          </Link>
        </div>
      ) : (
        <>
          <section className="stat-row">
            <Link to="/applications" className="card stat stat-link">
              <div className="stat-top">
                <span className="stat-label">Total tracked</span>
                <span className="stat-icon stat-icon-teal"><BriefcaseIcon size={15} /></span>
              </div>
              <span className="stat-value">{stats.total}</span>
            </Link>

            <Link to="/applications?status=applied" className="card stat stat-link">
              <div className="stat-top">
                <span className="stat-label">In progress</span>
                <span className="stat-icon stat-icon-blue"><CalendarIcon size={15} /></span>
              </div>
              <span className="stat-value">{active}</span>
            </Link>

            <Link to="/applications?status=offer" className="card stat stat-link">
              <div className="stat-top">
                <span className="stat-label">Offers</span>
                <span className="stat-icon stat-icon-green"><AwardIcon size={15} /></span>
              </div>
              <span className="stat-value">{stats.counts.offer}</span>
            </Link>

            <div className="card stat">
              <div className="stat-top">
                <span className="stat-label">Response rate</span>
                <span className="stat-icon stat-icon-amber"><TrendingIcon size={15} /></span>
              </div>
              <span className="stat-value">{responseRate}%</span>
            </div>
          </section>

          {overdue.length > 0 && (
            <section className="card card-overdue">
              <div className="card-head">
                <h2 className="overdue-heading">
                  <AlertIcon size={16} />
                  <span>Overdue follow-ups ({overdue.length})</span>
                </h2>
                <Link to="/applications?sort=followUp" className="small">View all</Link>
              </div>
              <ul className="list">
                {overdue.map((a) => (
                  <li key={a._id}>
                    <Link to={`/applications/${a._id}/edit`} className="list-link">
                      <CompanyAvatar name={a.company} small />
                      <span>
                        <strong>{a.company}</strong>
                        <span className="muted"> · {a.role}</span>
                      </span>
                    </Link>
                    <span className="list-meta">
                      <StatusBadge status={a.status} />
                      <span className="overdue-date">{formatDate(a.followUpDate)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="dash-grid">
            <section className="card">
              <div className="card-head">
                <h2>Pipeline breakdown</h2>
                <Link to="/applications" className="small">Open board</Link>
              </div>

              <div className="funnel-track" aria-hidden="true">
                {STATUSES.map(({ value }) => {
                  const pct = stats.total ? (stats.counts[value] / stats.total) * 100 : 0;
                  if (pct === 0) return null;
                  return <div key={value} className={`funnel-seg fill-${value}`} style={{ width: `${pct}%` }} />;
                })}
              </div>

              <ul className="status-bars">
                {STATUSES.map(({ value, label }) => {
                  const count = stats.counts[value];
                  const pct = stats.total ? (count / stats.total) * 100 : 0;
                  return (
                    <li key={value}>
                      <Link to={`/applications?status=${value}`} className="status-bar-label">
                        <span className={`status-dot fill-${value}`} aria-hidden="true" />
                        {label}
                      </Link>
                      <div className="status-bar-track">
                        <div className={`status-bar-fill fill-${value}`} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="status-bar-count">{count}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="card">
              <div className="card-head">
                <h2>Upcoming this week</h2>
                <CalendarIcon size={15} />
              </div>
              {stats.upcomingFollowUps.length === 0 ? (
                <p className="muted small">Nothing scheduled in the next 7 days.</p>
              ) : (
                <ul className="list">
                  {stats.upcomingFollowUps.map((a) => (
                    <li key={a._id}>
                      <Link to={`/applications/${a._id}/edit`} className="list-link">
                        <CompanyAvatar name={a.company} small />
                        <span>
                          <strong>{a.company}</strong>
                          <span className="muted small" style={{ display: 'block' }}>{a.role}</span>
                        </span>
                      </Link>
                      <span className="list-meta">{formatDate(a.followUpDate)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </>
  );
}
