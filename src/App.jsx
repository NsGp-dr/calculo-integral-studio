import { useState } from 'react'
import { TOPICS } from './constants'
import { callClaude } from './api'
import TopicCard from './components/TopicCard'
import ChatView from './components/ChatView'

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,600;1,300&family=Playfair+Display:wght@400;700;900&display=swap');

  .topic-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, transparent 60%, rgba(255,255,255,0.03));
    pointer-events: none;
    border-radius: 16px;
  }
  .topic-card:hover {
    transform: translateY(-3px) scale(1.02) !important;
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.3; transform: scale(0.8); }
    50%       { opacity: 1;   transform: scale(1.2); }
  }

  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0);   }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
`

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const startSession = async (topic) => {
    setSelectedTopic(topic)
    setMessages([])
    setLoading(true)

    const initMsg = {
      role: 'user',
      content: `Quiero estudiar el tema: "${topic.label}". ${topic.description}. Por favor, empieza con una pregunta de nivel introductorio para evaluar mi comprensión.`,
    }

    try {
      const reply = await callClaude([initMsg])
      setMessages([
        { role: 'user', content: initMsg.content, hidden: true },
        { role: 'assistant', content: reply },
      ])
    } catch (e) {
      setMessages([
        { role: 'assistant', content: `❌ Error al conectar con el tutor: ${e.message}` },
      ])
    }
    setLoading(false)
  }

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input.trim() }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setInput('')
    setLoading(true)

    const apiHistory = updated
      .filter((m) => !m.hidden)
      .map((m) => ({ role: m.role, content: m.content }))

    try {
      const reply = await callClaude(apiHistory)
      setMessages([...updated, { role: 'assistant', content: reply }])
    } catch (e) {
      setMessages([...updated, { role: 'assistant', content: `❌ Error: ${e.message}` }])
    }
    setLoading(false)
  }

  const handleBack = () => {
    setSelectedTopic(null)
    setMessages([])
    setInput('')
  }

  return (
    <>
      <style>{globalStyles}</style>

      <div
        style={{
          minHeight: '100vh',
          background: '#080c14',
          color: '#e8eef7',
          fontFamily: "'IBM Plex Mono', monospace",
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background grid */}
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(0,255,200,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,200,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Ambient orbs */}
        <div style={{
          position: 'fixed', top: '-20%', left: '-10%',
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,255,200,0.04) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 0,
        }} />
        <div style={{
          position: 'fixed', bottom: '-20%', right: '-10%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(126,184,255,0.05) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 0,
        }} />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: 900,
            margin: '0 auto',
            padding: '0 20px',
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', padding: '48px 0 36px' }}>
            <div style={{
              fontSize: 13,
              color: '#00ffc8',
              letterSpacing: '0.2em',
              marginBottom: 12,
              fontWeight: 300,
            }}>
              FORMULARIO DE ESTUDIO
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(36px, 6vw, 64px)',
                fontWeight: 900,
                background: 'linear-gradient(135deg, #ffffff 30%, #00ffc8 70%, #7eb8ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                marginBottom: 12,
              }}
            >
              Cálculo Integral
            </h1>
            <p style={{
              color: 'rgba(232,238,247,0.45)',
              fontSize: 14,
              letterSpacing: '0.05em',
              fontStyle: 'italic',
            }}>
              ∫ Tu tutor de IA para dominar la integración ∫
            </p>
          </div>

          {/* Content */}
          {!selectedTopic ? (
            <div style={{ animation: 'fadeIn 0.4s ease' }}>
              <div style={{
                fontSize: 12,
                color: 'rgba(232,238,247,0.35)',
                letterSpacing: '0.15em',
                marginBottom: 20,
                textAlign: 'center',
              }}>
                — SELECCIONA UN TEMA PARA COMENZAR —
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: 16,
                marginBottom: 32,
              }}>
                {TOPICS.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} onClick={startSession} />
                ))}
              </div>

              <div style={{
                background: 'rgba(0,255,200,0.04)',
                border: '1px solid rgba(0,255,200,0.1)',
                borderRadius: 12,
                padding: '16px 20px',
                fontSize: 12,
                color: 'rgba(232,238,247,0.5)',
                lineHeight: 1.7,
                marginBottom: 48,
              }}>
                <span style={{ color: '#00ffc8' }}>⚡ Modo tutor activo:</span>{' '}
                El sistema te hará preguntas, evaluará tus respuestas con rigor matemático
                y conectará cada concepto con los teoremas que le dan sentido.
                Escribe tus respuestas como lo harías en un examen.
              </div>
            </div>
          ) : (
            <ChatView
              topic={selectedTopic}
              messages={messages}
              loading={loading}
              input={input}
              onInputChange={setInput}
              onSend={sendMessage}
              onBack={handleBack}
            />
          )}
        </div>
      </div>
    </>
  )
}
