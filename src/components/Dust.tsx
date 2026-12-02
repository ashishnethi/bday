function unit(index: number) {
  const value = Math.sin(index * 127.1) * 43758.5453
  return value - Math.floor(value)
}

export function Dust({ count = 18, tone = 'light' }: { count?: number; tone?: 'light' | 'dark' }) {
  return (
    <div className={`dust ${tone}`} aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          style={{
            left: `${unit(index + 1) * 100}%`,
            top: `${unit(index + 4) * 100}%`,
            width: `${1.5 + unit(index + 2) * 3.2}px`,
            height: `${1.5 + unit(index + 2) * 3.2}px`,
            animationDelay: `${unit(index + 6) * 9}s`,
            animationDuration: `${10 + unit(index + 9) * 12}s`,
          }}
        />
      ))}
    </div>
  )
}
