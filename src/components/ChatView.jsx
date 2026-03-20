import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'

export default function ChatView({
  topic,
  messages,
  loading,
  input,
  onInputChange,
  onSend,
  onBack,
}) {
  const chatEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (!loading) inputRef.current?.focus()
  }, [loading])

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div style={{ paddingBottom: 40 }}>
      {/* Topic header bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 24,
          padding: '16px 20px',
          background: 'rgba(255,255,255,0.025)',
          border: `1px solid ${topic.color}33`,
          borderRadius: 14,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(232,238,247,0.5)',
            cursor: 'pointer',
            fontSize: 13,
            fontFamily: "'IBM Plex Mono', monospace",
            letterSpacing: '0.05em',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#00ffc8'
            e.target.style.transform = 'translateX(-2px)'
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'rgba(232,238,247,0.5)'
            e.target.style.transform = 'translateX(0)'
          }}
        >
          ← TEMAS
        </button>
        <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)' }} />
        <div
          style={{
            fontSize: 22,
            color: topic.color,
            textShadow: `0 0 15px ${topic.color}55`,
          }}
        >
          {topic.icon}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#e8eef7' }}>{topic.label}</div>
          <div style={{ fontSize: 11, color: 'rgba(232,238,247,0.4)', fontStyle: 'italic' }}>
            {topic.description}
          </div>
        </div>
      </div>

      {/* Messages window */}
      <div
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16,
          minHeight: 400,
          maxHeight: 520,
          overflowY: 'auto',
          padding: '20px 16px',
          marginBottom: 16,
        }}
      >
        {messages
          .filter((m) => !m.hidden)
          .map((msg, i) => (
            <MessageBubble key={i} msg={msg} />
          ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 42 }}>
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
                flexShrink: 0,
                boxShadow: '0 0 12px rgba(0,255,200,0.3)',
              }}
            >
              ∫
            </div>
            <TypingIndicator />
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 14,
          padding: '12px 16px',
        }}
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Escribe tu respuesta… (Enter para enviar, Shift+Enter para nueva línea)"
          disabled={loading}
          rows={3}
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            color: '#e8eef7',
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 14,
            lineHeight: 1.6,
            resize: 'none',
            letterSpacing: '0.01em',
            outline: 'none',
          }}
        />
        <button
          onClick={onSend}
          disabled={loading || !input.trim()}
          style={{
            background: loading || !input.trim()
              ? 'rgba(255,255,255,0.05)'
              : `linear-gradient(135deg, ${topic.color}cc, ${topic.color}88)`,
            border: 'none',
            borderRadius: 10,
            width: 44,
            height: 44,
            alignSelf: 'flex-end',
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            color: loading || !input.trim() ? 'rgba(255,255,255,0.2)' : '#080c14',
            fontSize: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            boxShadow: loading || !input.trim() ? 'none' : `0 4px 20px ${topic.color}33`,
            flexShrink: 0,
            transition: 'all 0.2s ease',
          }}
        >
          ↑
        </button>
      </div>

      <div
        style={{
          fontSize: 11,
          color: 'rgba(232,238,247,0.2)',
          textAlign: 'center',
          marginTop: 10,
          letterSpacing: '0.05em',
        }}
      >
        Responde como en un examen · El tutor evalúa y explica · Puedes pedir más preguntas
      </div>
    </div>
  )
}
