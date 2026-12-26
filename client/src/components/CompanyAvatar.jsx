const PALETTES = [
  ['#EFF6FF', '#1D4ED8'],
  ['#F0FDFA', '#0F766E'],
  ['#FFFBEB', '#B45309'],
  ['#FDF2F8', '#BE185D'],
  ['#F5F3FF', '#6D28D9'],
  ['#ECFDF5', '#047857'],
  ['#F1F5F9', '#334155'],
];

function getInitials(name = '') {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function getPalette(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTES[hash % PALETTES.length];
}

export default function CompanyAvatar({ name, small = false }) {
  const [bg, fg] = getPalette(name);
  return (
    <span
      aria-hidden="true"
      className={`company-avatar ${small ? 'company-avatar-sm' : ''}`}
      style={{ backgroundColor: bg, color: fg }}
    >
      {getInitials(name)}
    </span>
  );
}
