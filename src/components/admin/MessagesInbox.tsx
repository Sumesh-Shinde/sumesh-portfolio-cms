import { Check, Inbox, Mail, Trash2 } from 'lucide-react'
import type { ContactMessage } from '../../types/portfolio'
import { BTN_DANGER, BTN_SECONDARY } from './AdminUI'

interface MessagesInboxProps {
  messages: ContactMessage[]
  onToggleRead: (id: string, isRead: boolean) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export function MessagesInbox({
  messages,
  onToggleRead,
  onDelete,
}: MessagesInboxProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[var(--text)]">Messages Inbox</h2>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Contact messages captured by the form. (In production, Web3Forms continues sending instant email alerts without waking Render.)
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="surface-card rounded-2xl p-12 text-center">
          <Inbox className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
          <p className="mt-3 text-sm font-medium text-[var(--text)]">
            No messages yet
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Messages sent through the contact form will show up here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`surface-card rounded-2xl p-5 ${
                !msg.isRead ? 'border-amber-500/40' : ''
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text)]">
                      {msg.name}
                    </h3>
                    {!msg.isRead && (
                      <span className="font-mono-tech rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-500">
                        New
                      </span>
                    )}
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {msg.email}
                    </span>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-secondary)]">
                    {msg.message}
                  </p>
                  <p className="font-mono-tech mt-2 text-[10px] text-[var(--text-muted)]">
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${msg.email}?subject=Re: Portfolio Message`}
                    className={BTN_SECONDARY}
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-500" />
                    Reply
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggleRead(msg.id, !msg.isRead)}
                    className={BTN_SECONDARY}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {msg.isRead ? 'Unread' : 'Mark Read'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(msg.id)}
                    className={BTN_DANGER}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
