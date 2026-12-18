import { Bell } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import useStoredState from '../../hooks/useStoredState.js'

const initialNotifications = [
  { id: 1, title: 'STEM Fellowship deadline', text: 'Applications close March 28.', unread: true },
  { id: 2, title: 'Leadership course added', text: 'A new course is available in the academy.', unread: true },
]

export default function StudentNotifications() {
  const { t } = useApp()
  const [notifications, setNotifications] = useStoredState('safeher-notifications', initialNotifications)
  const hasUnread = notifications.some((item) => item.unread)

  return <section className="role-section">
    <header className="workspace-section-heading">
      <div><span className="section-kicker">{t('safeherDemo')}</span><h2>{t('notifications')}</h2><p>{t('notificationsDescription')}</p></div>
      <button className="button button-soft" type="button" disabled={!hasUnread} onClick={() => setNotifications((current) => current.map((item) => ({ ...item, unread: false })))}>{t('markAllRead')}</button>
    </header>
    <div className="role-feed">
      {notifications.map((item) => <article className={item.unread ? 'role-feed-item unread' : 'role-feed-item'} key={item.id}>
        <Bell size={18}/><div><strong>{t(item.title)}</strong><p>{t(item.text)}</p></div>
      </article>)}
      {!notifications.length && <p className="workspace-empty">{t('emptyNotifications')}</p>}
    </div>
  </section>
}
