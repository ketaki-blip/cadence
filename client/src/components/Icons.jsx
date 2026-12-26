/** Crisp minimal SVG icons (zero extra bundle dependencies). */
export function CadenceMark({ size = 26, dark = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={dark ? '#1E293B' : '#0F172A'} />
      <rect x="7" y="15" width="4" height="10" rx="2" fill="#94A3B8" />
      <rect x="14" y="11" width="4" height="14" rx="2" fill="#E2E8F0" />
      <rect x="21" y="7" width="4" height="18" rx="2" fill="#14B8A6" />
    </svg>
  );
}

const iconProps = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
});

export const HomeIcon = ({ size = 17 }) => (
  <svg {...iconProps(size)}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

export const BriefcaseIcon = ({ size = 17 }) => (
  <svg {...iconProps(size)}>
    <rect x="2.5" y="7" width="19" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M2.5 12h19" />
  </svg>
);

export const PlusIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const SearchIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const DownloadIcon = ({ size = 15 }) => (
  <svg {...iconProps(size)}>
    <path d="M12 3v12m0 0-4-4m4 4 4-4" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);

export const LogOutIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m16 17 5-5-5-5M21 12H9" />
  </svg>
);

export const ExternalLinkIcon = ({ size = 13 }) => (
  <svg {...iconProps(size)}>
    <path d="M14 5h5v5M19 5l-9 9" />
    <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
  </svg>
);

export const CalendarIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

export const AlertIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4m0 4h.01" />
  </svg>
);

export const CheckIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <path d="m5 12 5 5L20 7" />
  </svg>
);

export const ListIcon = ({ size = 15 }) => (
  <svg {...iconProps(size)}>
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
  </svg>
);

export const BoardIcon = ({ size = 15 }) => (
  <svg {...iconProps(size)}>
    <rect x="3" y="4" width="5" height="16" rx="1" />
    <rect x="10" y="4" width="5" height="11" rx="1" />
    <rect x="17" y="4" width="4" height="14" rx="1" />
  </svg>
);

export const SparkIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </svg>
);

export const EyeIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const EyeOffIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <path d="M17.94 17.94A10.1 10.1 0 0 1 12 19c-6.5 0-10-7-10-7a18.2 18.2 0 0 1 4.22-5.17" />
    <path d="M9.9 4.24A9.1 9.1 0 0 1 12 4c6.5 0 10 7 10 7a18.4 18.4 0 0 1-2.16 3.19" />
    <path d="M1 1l22 22" />
  </svg>
);

export const ArrowLeftIcon = ({ size = 15 }) => (
  <svg {...iconProps(size)}>
    <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
  </svg>
);

export const TrendingIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <path d="m22 7-8.5 8.5-5-5L2 17" />
    <path d="M16 7h6v6" />
  </svg>
);

export const AwardIcon = ({ size = 16 }) => (
  <svg {...iconProps(size)}>
    <circle cx="12" cy="8" r="5" />
    <path d="M8.5 13 7 21l5-2.5L17 21l-1.5-8" />
  </svg>
);
