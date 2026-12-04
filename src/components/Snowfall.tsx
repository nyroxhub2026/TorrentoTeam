export default function Snowfall() {
  return <div className="snow-layer" aria-hidden="true">
    {Array.from({ length: 34 }, (_, i) => <i key={i} style={{
      left: `${(i * 37) % 100}%`,
      animationDelay: `${(i % 11) * -1.7}s`,
      animationDuration: `${10 + (i % 8) * 2}s`,
      opacity: 0.25 + (i % 5) * 0.12,
      width: `${3 + (i % 4)}px`,
      height: `${3 + (i % 4)}px`,
    }} />)}
  </div>
}