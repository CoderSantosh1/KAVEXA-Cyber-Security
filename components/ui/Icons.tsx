type P = { className?: string };
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowUpRight = ({ className = "size-4" }: P) => <svg {...base} strokeWidth={2.2} className={className}><path d="M7 17 17 7M9 7h8v8" /></svg>;
export const ArrowRight = ({ className = "size-4" }: P) => <svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const ArrowLeft = ({ className = "size-4" }: P) => <svg {...base} className={className}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
export const ShieldCheck = ({ className = "size-6" }: P) => <svg {...base} strokeWidth={1.4} className={className}><path d="M12 3 5 6v5c0 4.6 3 8.2 7 10 4-1.8 7-5.400 7-10V6z" /><path d="m9 12 2 2 4-4" /></svg>;
export const Check = ({ className = "size-4" }: P) => <svg {...base} strokeWidth={2.4} className={className}><path d="m5 12.5 4.5 4.500L19 7" /></svg>;
export const Star = ({ className = "size-4" }: P) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}><path d="m12 2.5 2.900 6 6.600.900-4.800 4.600 1.200 6.500-5.900-3.100-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.900z" /></svg>;
export const Spark = ({ className = "size-4" }: P) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}><path d="M12 2c1 6.500 3.500 9 10 10-6.500 1-9 3.500-10 10-1-6.500-3.500-9-10-10 6.500-1 9-3.500 10-10Z" /></svg>;

export const Mark = ({ className = "size-14" }: P) => (
  <svg viewBox="0 0 56 56" aria-hidden className={className}>
    <defs><linearGradient id="kv-mark" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2f6bff" /><stop offset="1" stopColor="#8b5cff" /></linearGradient></defs>
    <rect width="56" height="56" rx="15" fill="url(#kv-mark)" />
    <path d="M19 26v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#fff" strokeWidth="4.5" />
    <rect x="14" y="24" width="28" height="22" rx="6" fill="#fff" />
    <circle cx="28" cy="32.500" r="3.500" fill="#2f6bff" /><rect x="26.500" y="33" width="3" height="8" rx="1.500" fill="#2f6bff" />
  </svg>
);

export const Social = ({ name, className = "size-4" }: P & { name: string }) => (
  <svg {...base} className={className}>
    {name === "linkedin" && <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.500v.01M12 17v-6m0 2.500c0-3.500 4.500-3.500 4.500 0V17" /></>}
    {name === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7v.01" /></>}
    {name === "x" && <path d="M5 4l14 16M19 4 5 20" />}
    {name === "youtube" && <><rect x="3" y="6" width="18" height="12" rx="3" /><path d="m11 10 4 2-4 2z" /></>}
  </svg>
);
