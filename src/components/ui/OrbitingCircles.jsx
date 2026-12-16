export function OrbitingNode({
  children,
  radius = 110,
  duration = 20,
  angle = 0,
  reverse = false,
  className = '',
}) {
  return (
    <div
      style={{
        '--radius': radius,
        '--duration': duration,
        '--angle': angle,
      }}
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
        reverse ? 'animate-orbit-reverse' : 'animate-orbit-node'
      } ${className}`}
    >
      {children}
    </div>
  );
}

