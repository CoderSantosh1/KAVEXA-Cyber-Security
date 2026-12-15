const paths: Record<string, string> = {
  shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM8.5 12l2.5 2.5 4.5-5",
  star: "M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.800 6.600 19.700l1.1-6.100L3.200 9.400l6.100-.800z",
  tag: "M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM7.500 7.500v.01",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.01",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5a6.5 6.5 0 0 1 3.5 5.5",
  briefcase: "M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18",
  award: "M12 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM8.5 13 7 21l5-3 5 3-1.500-8",
  eye: "M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  radar: "M12 21a9 9 0 1 0-9-9M12 17a5 5 0 1 0-5-5M12 12 4 19",
  laptop: "M5 5h14v11H5zM2 19h20",
  network: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  bug: "M8 9a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zM12 11v8M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 20l4-3M20 20l-4-3",
  cloud: "M7 19a5 5 0 0 1-.5-10A6 6 0 0 1 18 10a4.500 4.500 0 0 1-.500 9z",
  key: "M8 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM11.500 11.500 20 3M16 7l3 3",
  clipboard: "M8 5H6v16h12V5h-2M9 3h6v4H9zM9 14l2 2 4-4",
  siren: "M7 18v-6a5 5 0 0 1 10 0v6M5 18h14v3H5zM12 2v2M4 6l1.500 1.500M20 6l-1.500 1.500",
  cap: "M12 4 2 9l10 5 10-5zM6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6",
  bank: "M3 10 12 4l9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  heart: "M12 20s-8-4.500-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6.500-8 11-8 11zM7 12h3l1.500-2.500 2 5L15 12h2",
  bag: "M5 8h14l-1 13H6zM9 11V6a3 3 0 0 1 6 0v5",
  landmark: "M4 21h16M6 21V11M18 21V11M10 21v-6h4v6M4 11h16M12 3a6 6 0 0 1 6 8H6a6 6 0 0 1 6-8z",
  file: "M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7",
  pen: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9v.01",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .900-1 1.700M12 17v.01",
};

export default function NavIcon({ name }: { name: string }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/6 text-cyan">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-5"><path d={paths[name]} /></svg>
    </span>
  );
}
