import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { STATUSES } from '../utils/constants';
import { formatDate } from '../utils/format';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import Pagination from '../components/Pagination';
import CompanyAvatar from '../components/CompanyAvatar';
import {
  BoardIcon,
  BriefcaseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ListIcon,
  PlusIcon,
  SearchIcon,
} from '../components/Icons';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'company', label: 'Company A–Z' },
  { value: 'followUp', label: 'Follow-up date' },
];

function isOverdue(app) {
  if (!app.followUpDate || app.status === 'offer' || app.status === 'rejected') return false;
  const todayUtc = new Date().toISOString().slice(0, 10);
  return new Date(app.followUpDate).toISOString().slice(0, 10) < todayUtc;
}

export default function ApplicationsPage() {
  const [params, setParams] = useSearchParams();
  const status = params.get('status') || '';
  const sort = params.get('sort') || 'newest';
  const page = Number(params.get('page')) || 1;
  const search = params.get('search') || '';

  const [searchInput, setSearchInput] = useState(search);
  const [prevSearch, setPrevSearch] = useState(search);
  const [view, setView] = useState('table');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  if (search !== prevSearch) {
    setPrevSearch(search);
    setSearchInput(search);
  }

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast((curr) => (curr === message ? '' : curr)), 2600);
  }, []);

  const updateParams = useCallback(
    (changes) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        for (const [k, v] of Object.entries(changes)) {
          if (v) next.set(k, v);
          else next.delete(k);
        }
        if (!('page' in changes)) next.delete('page');
        return next;
      });
    },
    [setParams]
  );

  useEffect(() => {
    if (searchInput === search) return;
    const t = setTimeout(() => updateParams({ search: searchInput.trim() }), 350);
    return () => clearTimeout(t);
  }, [searchInput, search, updateParams]);

  const [reloadKey, setReloadKey] = useState(0);
  const load = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    let ignore = false;
    api
      .listApplications({
        status,
        sort,
        page: view === 'board' ? 1 : page,
        search,
        limit: view === 'board' ? 50 : 10,
      })
      .then((res) => {
        if (ignore) return;
        setData(res);
        setError('');
      })
      .catch((err) => !ignore && setError(err.message));
    return () => { ignore = true; };
  }, [status, sort, page, search, view, reloadKey]);

  const handleStatusChange = async (app, newStatus) => {
    setBusyId(app._id);
    setError('');
    try {
      const updated = await api.updateApplication(app._id, { status: newStatus });
      setData((d) => ({ ...d, items: d.items.map((a) => (a._id === app._id ? updated : a)) }));
      showToast(`${app.company} moved to ${newStatus}`);
      if (status && newStatus !== status) load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (app) => {
    setBusyId(app._id);
    setConfirmDeleteId(null);
    setError('');
    try {
      await api.deleteApplication(app._id);
      showToast(`Deleted ${app.company}`);
      if (data.items.length === 1 && page > 1) updateParams({ page: String(page - 1) });
      else load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const [exporting, setExporting] = useState(false);
  const handleExport = async () => {
    setExporting(true);
    setError('');
    try {
      const blob = await api.exportApplications({ status, search });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'applications.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Exported applications.csv');
    } catch (err) {
      setError(err.message);
    } finally {
      setExporting(false);
    }
  };

  const hasFilters = Boolean(status || search);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Applications</h1>
          <p className="muted">
            {data ? `${data.pagination.total} tracked role${data.pagination.total === 1 ? '' : 's'}` : 'Loading…'}
          </p>
        </div>
        <div className="row-actions">
          <button type="button" className="btn btn-ghost" onClick={handleExport} disabled={exporting}>
            <DownloadIcon />
            <span>{exporting ? 'Exporting…' : hasFilters ? 'Export filtered' : 'Export CSV'}</span>
          </button>
          <Link to="/applications/new" className="btn btn-primary">
            <PlusIcon size={15} />
            <span>Add application</span>
          </Link>
        </div>
      </div>

      {/* Status pill tabs */}
      <div className="status-tabs" role="tablist" aria-label="Filter by status">
        <button
          type="button"
          role="tab"
          aria-selected={status === ''}
          className={`status-tab ${status === '' ? 'active' : ''}`}
          onClick={() => updateParams({ status: '' })}
        >
          All
        </button>
        {STATUSES.map((s) => (
          <button
            key={s.value}
            type="button"
            role="tab"
            aria-selected={status === s.value}
            className={`status-tab ${status === s.value ? 'active' : ''}`}
            onClick={() => updateParams({ status: s.value })}
          >
            <span className={`status-dot fill-${s.value}`} aria-hidden="true" />
            {s.label}
          </button>
        ))}
      </div>

      {/* Search, sort & view toggle toolbar */}
      <div className="card filters-bar">
        <div className="input-wrap search-box">
          <span className="input-leading-icon"><SearchIcon size={15} /></span>
          <input
            type="search"
            className="input-with-icon"
            placeholder="Search company, role, or location…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search applications"
            maxLength={100}
          />
        </div>

        <select
          className="sort-select"
          value={sort}
          onChange={(e) => updateParams({ sort: e.target.value === 'newest' ? '' : e.target.value })}
          aria-label="Sort"
        >
          {SORT_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>

        <div className="view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={`view-btn ${view === 'table' ? 'active' : ''}`}
            onClick={() => setView('table')}
            aria-pressed={view === 'table'}
          >
            <ListIcon size={14} />
            <span>List</span>
          </button>
          <button
            type="button"
            className={`view-btn ${view === 'board' ? 'active' : ''}`}
            onClick={() => setView('board')}
            aria-pressed={view === 'board'}
          >
            <BoardIcon size={14} />
            <span>Board</span>
          </button>
        </div>

        {hasFilters && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => { setSearchInput(''); updateParams({ status: '', search: '' }); }}
          >
            Reset
          </button>
        )}
      </div>

      <Alert>{error}</Alert>

      {!data ? (
        !error && <Spinner />
      ) : data.items.length === 0 ? (
        <div className="card empty">
          <div className="empty-icon"><BriefcaseIcon size={20} /></div>
          {page > data.pagination.pages ? (
            <>
              <h3>This page is empty</h3>
              <button type="button" className="btn btn-ghost" onClick={() => updateParams({ page: '' })}>
                Go to page 1
              </button>
            </>
          ) : hasFilters ? (
            <>
              <h3>No matches found</h3>
              <p className="muted">Try adjusting your search or clearing the status filter.</p>
            </>
          ) : (
            <>
              <h3>No applications yet</h3>
              <p className="muted">Start building your pipeline by adding your first role.</p>
              <Link to="/applications/new" className="btn btn-primary">
                <PlusIcon size={15} />
                <span>Add your first application</span>
              </Link>
            </>
          )}
        </div>
      ) : view === 'board' ? (
        <div className="board-grid">
          {STATUSES.map((col) => {
            const colItems = data.items.filter((a) => a.status === col.value);
            return (
              <section key={col.value} className="board-col" aria-label={col.label}>
                <div className="board-col-head">
                  <span className="board-col-title">
                    <span className={`status-dot fill-${col.value}`} aria-hidden="true" />
                    {col.label}
                  </span>
                  <span className="board-count">{colItems.length}</span>
                </div>

                {colItems.length === 0 ? (
                  <div className="board-empty">Empty</div>
                ) : (
                  colItems.map((app) => (
                    <article
                      key={app._id}
                      className={`board-card ${busyId === app._id ? 'row-busy' : ''}`}
                    >
                      <div className="company-cell">
                        <CompanyAvatar name={app.company} small />
                        <div style={{ minWidth: 0 }}>
                          <strong style={{ display: 'block', fontSize: '0.88rem' }}>{app.company}</strong>
                          <span className="muted small" style={{ display: 'block' }}>{app.role}</span>
                        </div>
                      </div>

                      {app.salary && <span className="salary-chip">{app.salary}</span>}

                      <div className="board-card-foot">
                        <select
                          className={`status-select badge-${app.status}`}
                          value={app.status}
                          disabled={busyId === app._id}
                          onChange={(e) => handleStatusChange(app, e.target.value)}
                          aria-label={`Status for ${app.company}`}
                        >
                          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                        </select>
                        <Link to={`/applications/${app._id}/edit`} className="small" style={{ fontWeight: 600 }}>
                          Edit
                        </Link>
                      </div>
                    </article>
                  ))
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <>
          <div className="card table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Applied</th>
                  <th>Follow up</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {data.items.map((app) => {
                  const overdue = isOverdue(app);
                  const confirming = confirmDeleteId === app._id;
                  return (
                    <tr key={app._id} className={busyId === app._id ? 'row-busy' : ''}>
                      <td>
                        <div className="company-cell">
                          <CompanyAvatar name={app.company} />
                          <div>
                            <strong>{app.company}</strong>
                            {app.location && <div className="muted small">{app.location}</div>}
                          </div>
                        </div>
                      </td>
                      <td>
                        {app.jobUrl ? (
                          <a href={app.jobUrl} target="_blank" rel="noopener noreferrer" className="role-link">
                            <span>{app.role}</span>
                            <ExternalLinkIcon />
                          </a>
                        ) : (
                          <strong>{app.role}</strong>
                        )}
                        {app.salary && <div><span className="salary-chip">{app.salary}</span></div>}
                      </td>
                      <td>
                        <select
                          className={`status-select badge-${app.status}`}
                          value={app.status}
                          disabled={busyId === app._id}
                          onChange={(e) => handleStatusChange(app, e.target.value)}
                          aria-label={`Status for ${app.company}`}
                        >
                          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                        </select>
                      </td>
                      <td className="date-cell">{formatDate(app.appliedDate)}</td>
                      <td className="date-cell">
                        <span className={overdue ? 'overdue-date' : ''}>
                          {formatDate(app.followUpDate)}
                          {overdue && <span className="overdue-tag">Overdue</span>}
                        </span>
                      </td>
                      <td>
                        <div className="row-actions">
                          {confirming ? (
                            <>
                              <button
                                type="button"
                                className="btn btn-danger-solid btn-sm"
                                disabled={busyId === app._id}
                                onClick={() => handleDelete(app)}
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <Link to={`/applications/${app._id}/edit`} className="btn btn-ghost btn-sm">Edit</Link>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                disabled={busyId === app._id}
                                onClick={() => setConfirmDeleteId(app._id)}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <p className="muted small tabular">
              Showing {data.items.length} of {data.pagination.total}
            </p>
            <Pagination
              page={data.pagination.page}
              pages={data.pagination.pages}
              onChange={(p) => updateParams({ page: p > 1 ? String(p) : '' })}
            />
          </div>
        </>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-dot" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
