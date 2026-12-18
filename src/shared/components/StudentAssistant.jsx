import { useState } from 'react'
import { Bot, Send } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import useStoredState from '../../hooks/useStoredState.js'
import { getMockAIResponse } from '../../services/mock/safeherMockService.js'

export default function StudentAssistant() {
  const { t } = useApp()
  const [messages, setMessages] = useStoredState('safeher-ai-history', [
    { id: 'welcome', sender: 'assistant', text: 'Hello. I am the SafeHer demo assistant. I can help you plan studies, scholarships, a CV, or mentorship.' },
  ])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)

  function send(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || loading) return
    setMessages((current) => [...current, { id: `u-${Date.now()}`, sender: 'user', text }])
    setDraft('')
    setLoading(true)
    window.setTimeout(() => {
      setMessages((current) => [...current, { id: `a-${Date.now()}`, sender: 'assistant', text: getMockAIResponse(text) }])
      setLoading(false)
    }, 350)
  }

  return <section className="role-section">
    <header className="workspace-section-heading">
      <div><span className="section-kicker">{t('safeherDemo')}</span><h2>{t('aiAssistant')}</h2><p>{t('assistantDisclaimer')}</p></div>
    </header>
    <div className="ai-chat-panel">
      <div className="ai-chat-history" aria-live="polite">
        {messages.map((message) => <article className={`ai-message ${message.sender}`} key={message.id}>
          <span>{message.sender === 'assistant' ? <><Bot size={14}/> SafeHer Assistant</> : t('you')}</span>
          <p>{message.text}</p>
        </article>)}
      </div>
      {loading && <p className="workspace-inline-notice" role="status">{t('preparingResponse')}</p>}
      <form className="conversation-compose" onSubmit={send}>
        <input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength="500" placeholder={t('assistantPlaceholder')} disabled={loading}/>
        <button className="comment-send" type="submit" disabled={loading || !draft.trim()} aria-label={t('sendMessage')}><Send size={16}/></button>
      </form>
    </div>
  </section>
}
