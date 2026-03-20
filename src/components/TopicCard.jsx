export default function TopicCard({ topic, onClick }) {
  return (
    <div
      className="topic-card"
      onClick={() => onClick(topic)}
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: `1px solid ${topic.color}22`,
        borderRadius: 16,
        padding: '22px 20px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div
        style={{
          fontSize: 28,
          marginBottom: 10,
          color: topic.color,
          fontFamily: "'Playfair Display', serif",
          textShadow: `0 0 20px ${topic.color}55`,
        }}
      >
        {topic.icon}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: '#e8eef7',
          marginBottom: 6,
          lineHeight: 1.3,
        }}
      >
        {topic.label}
      </div>
      <div
        style={{
          fontSize: 12,
          color: 'rgba(232,238,247,0.4)',
          lineHeight: 1.5,
          fontStyle: 'italic',
        }}
      >
        {topic.description}
      </div>
      <div
        style={{
          marginTop: 14,
          fontSize: 11,
          color: topic.color,
          letterSpacing: '0.1em',
          opacity: 0.7,
        }}
      >
        INICIAR →
      </div>
    </div>
  )
}
