const FLAKES = [
  { left: '4%', size: 6, duration: 15, delay: -2, drift: '20px', opacity: 0.45 },
  { left: '12%', size: 8, duration: 19, delay: -7, drift: '-22px', opacity: 0.38 },
  { left: '21%', size: 5, duration: 14, delay: -11, drift: '18px', opacity: 0.5 },
  { left: '31%', size: 7, duration: 21, delay: -4, drift: '-15px', opacity: 0.35 },
  { left: '42%', size: 6, duration: 17, delay: -13, drift: '26px', opacity: 0.45 },
  { left: '53%', size: 9, duration: 22, delay: -6, drift: '-24px', opacity: 0.32 },
  { left: '64%', size: 5, duration: 15, delay: -9, drift: '16px', opacity: 0.5 },
  { left: '74%', size: 7, duration: 18, delay: -1, drift: '-20px', opacity: 0.4 },
  { left: '84%', size: 6, duration: 16, delay: -12, drift: '22px', opacity: 0.44 },
  { left: '93%', size: 8, duration: 20, delay: -5, drift: '-18px', opacity: 0.36 },
  { left: '16%', size: 4, duration: 13, delay: -10, drift: '14px', opacity: 0.48 },
  { left: '48%', size: 5, duration: 16, delay: -3, drift: '-12px', opacity: 0.42 },
  { left: '69%', size: 4, duration: 14, delay: -8, drift: '18px', opacity: 0.46 },
  { left: '89%', size: 5, duration: 18, delay: -14, drift: '-16px', opacity: 0.4 },
];

export default function Snowfall({ tone = 'gold' }) {
  const colorClass =
    tone === 'light'
      ? 'bg-[#FFF5D6] shadow-[0_0_8px_rgba(248,226,166,0.75)]'
      : 'bg-[#D9A84E]/70 shadow-[0_0_8px_rgba(201,154,69,0.5)]';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`snowflake-particle absolute top-0 rounded-full ${colorClass}`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            '--flake-drift': flake.drift,
            '--flake-opacity': flake.opacity,
          }}
        />
      ))}
    </div>
  );
}
