export default function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '12px 0' }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#00ffc8',
            display: 'inline-block',
            animation: `pulse 1.2s ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
