export default function MessageBubble({ msg }) {
  const isUser = msg.role === 'user'

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 16,
        animation: 'fadeSlideIn 0.3s ease',
      }}
    >
      {!isUser && (
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #00ffc8, #7eb8ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            marginRight: 10,
            flexShrink: 0,
            marginTop: 4,
            boxShadow: '0 0 12px rgba(0,255,200,0.3)',
          }}
        >
          ∫
        </div>
      )}
      <div
        style={{
          maxWidth: '78%',
          padding: '12px 16px',
          borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          background: isUser
            ? 'linear-gradient(135deg, #1a3a5c, #0d2137)'
            : 'rgba(255,255,255,0.04)',
          border: isUser
            ? '1px solid rgba(126,184,255,0.3)'
            : '1px solid rgba(255,255,255,0.08)',
          color: '#e8eef7',
          fontSize: 14.5,
          lineHeight: 1.7,
          whiteSpace: 'pre-wrap',
          fontFamily: "'IBM Plex Mono', monospace",
          letterSpacing: '0.01em',
        }}
      >
        {msg.content}
      </div>
    </div>
  )
}
