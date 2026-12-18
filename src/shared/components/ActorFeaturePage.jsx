import { useMemo, useState } from 'react'
import { CheckCircle2, Edit3, Plus, Search, Trash2 } from 'lucide-react'
import useStoredState from '../../hooks/useStoredState.js'
import { useApp } from '../../context/AppContext.jsx'

export default function ActorFeaturePage({ storageKey, title, description, responsibilities, seed = [], fields = [], statusOptions = ['Active', 'Pending', 'Completed'] }) {
  const { t, language } = useApp()
  const [items, setItems] = useStoredState(storageKey, seed)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [notice, setNotice] = useState('')
  const [openForm, setOpenForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  const filtered = useMemo(() => items.filter((item) => {
    const text = Object.values(item).join(' ').toLowerCase()
    return text.includes(query.toLowerCase()) && (status === 'All' || item.status === status)
  }), [items, query, status])

  function submitItem(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const values = {}
    fields.forEach((field) => { values[field.name] = String(data.get(field.name) || '').trim() })
    if (fields.some((field) => field.required && !values[field.name])) {
      setNotice(t('actorRequiredFields'))
      return
    }
    if (editingItem) {
      setItems(items.map((item) => item.id === editingItem.id ? {
        ...item,
        ...values,
        history: [...(item.history || []), `${t('updatedAt')} ${new Date().toLocaleString(language)}`],
      } : item))
      setEditingItem(null)
      setOpenForm(false)
      event.currentTarget.reset()
      setNotice(t('actorItemUpdated', { title: t(title) }))
      return
    }
    const item = { id: `demo-${Date.now()}`, status: statusOptions[0], createdAt: new Date().toISOString(), history: [t('actorItemCreatedHistory')] }
    Object.assign(item, values)
    setItems([item, ...items])
    event.currentTarget.reset()
    setOpenForm(false)
    setNotice(t('actorItemCreated', { title: t(title) }))
  }

  function updateStatus(id, nextStatus) {
    setItems(items.map((item) => item.id === id ? {
      ...item,
      status: nextStatus,
      history: [...(item.history || []), `${t(nextStatus)} · ${new Date().toLocaleString(language)}`],
    } : item))
    setNotice(t('actorStatusChanged', { status: t(nextStatus) }))
  }

  function removeItem(item) {
    if (!window.confirm(t('actorRemoveConfirm', { title: item.title || item.name || t('demoItem') }))) return
    setItems(items.filter((entry) => entry.id !== item.id))
    setNotice(t('actorItemRemoved'))
  }

  function startEditing(item) {
    setEditingItem(item)
    setOpenForm(true)
  }

  return (
    <section className="actor-feature">
      <header className="actor-feature-heading">
        <div><span className="section-kicker">{t('SAFEHER DEMO FEATURE')}</span><h1>{t(title)}</h1><p>{t(description)}</p></div>
        {fields.length > 0 && <button className="button button-solid" onClick={() => { setEditingItem(null); setOpenForm(!openForm) }}><Plus size={16}/> {openForm ? t('Close form') : t('Add demo record')}</button>}
      </header>
      <aside className="actor-responsibilities"><strong>{t('Available actions')}</strong><p>{t(responsibilities)}</p></aside>
      {openForm && <form className="actor-form" onSubmit={submitItem}>
        {fields.map((field) => <label key={field.name}>{t(field.label)}{field.type === 'textarea'
          ? <textarea name={field.name} required={field.required} placeholder={field.placeholder ? t(field.placeholder) : ''} defaultValue={editingItem?.[field.name] || ''}/>
          : field.type === 'select'
            ? <select name={field.name} required={field.required} defaultValue={editingItem?.[field.name] || field.options?.[0] || ''}>{(field.options || []).map((option) => <option key={option}>{t(option)}</option>)}</select>
            : <input name={field.name} type={field.type || 'text'} required={field.required} placeholder={field.placeholder ? t(field.placeholder) : ''} defaultValue={editingItem?.[field.name] || ''}/>}</label>)}
        <div className="actor-form-actions"><button className="button button-solid" type="submit"><CheckCircle2 size={16}/> {editingItem ? t('Save changes') : t('Save record')}</button><button className="button button-soft" type="button" onClick={() => { setOpenForm(false); setEditingItem(null) }}>{t('Cancel')}</button></div>
      </form>}
      <div className="actor-toolbar">
        <label className="workspace-search"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('actorSearchPlaceholder', { title: t(title).toLowerCase() })}/></label>
        {statusOptions.length > 0 && <select value={status} onChange={(event) => setStatus(event.target.value)}><option value="All">{t('All')}</option>{statusOptions.map((option) => <option key={option}>{t(option)}</option>)}</select>}
      </div>
      {notice && <p className="actor-notice" role="status">{notice}</p>}
      {filtered.length === 0 ? <div className="workspace-empty"><Search size={22}/><strong>{t('No demo records found')}</strong><p>{t('Change the search or add a new record.')}</p></div> :
        <div className="actor-record-grid">{filtered.map((item) => <article className="actor-record" key={item.id}>
          <div className="actor-record-head"><span className="sample-tag">{t(item.status || statusOptions[0])}</span><div className="actor-record-actions">{fields.length > 0 && <button className="icon-btn" aria-label={t('Edit demo record')} onClick={() => startEditing(item)}><Edit3 size={16}/></button>}<button className="icon-btn" aria-label={t('Delete demo record')} onClick={() => removeItem(item)}><Trash2 size={16}/></button></div></div>
          <h2>{item.name || item.title || t('demoItem')}</h2>
          {item.category && <p><strong>{t('Category:')}</strong> {t(item.category)}</p>}
          {item.description && <p>{item.description}</p>}
          {item.email && <p>{item.email}</p>}
          {item.deadline && <p><strong>{t('Deadline:')}</strong> {item.deadline}</p>}
          <div className="actor-status-actions">{statusOptions.filter((option) => option !== item.status).slice(0, 2).map((option) =>
            <button className="button button-soft" key={option} onClick={() => updateStatus(item.id, option)}>{t(option)}</button>)}</div>
          {(item.history || []).length > 0 && <details><summary>{t('Activity history')}</summary><ul>{item.history.map((entry, index) => <li key={`${entry}-${index}`}>{entry}</li>)}</ul></details>}
        </article>)}</div>}
    </section>
  )
}
