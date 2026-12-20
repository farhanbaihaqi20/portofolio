import { useRef } from 'react';
import { Check, Terminal } from 'lucide-react';
import { usePresenceExit } from '../hooks/usePresenceExit';

interface TerminalToastProps {
  message: string | null;
  kind?: 'info' | 'success';
  liftMobile?: boolean;
}

export function TerminalToast({ message, kind = 'success', liftMobile = false }: TerminalToastProps) {
  const { rendered, exiting } = usePresenceExit(Boolean(message), 180);
  const lastContentRef = useRef<{ message: string; kind: 'info' | 'success' }>({
    message: '',
    kind,
  });

  if (message) {
    lastContentRef.current = { message, kind };
  }

  if (!rendered) return null;

  const displayMessage = message ?? lastContentRef.current.message;
  const displayKind = message ? kind : lastContentRef.current.kind;

  return (
    <div
      className={`term-toast is-${displayKind}${liftMobile ? ' is-lifted' : ''}${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="term-toast-icon" aria-hidden="true">
        {displayKind === 'success' ? (
          <span className="copy-check-pop">
            <Check size={12} strokeWidth={2.25} />
          </span>
        ) : (
          <Terminal size={12} strokeWidth={2} />
        )}
      </span>
      <span className="term-toast-prompt" aria-hidden="true">
        $
      </span>
      <span className="term-toast-text">{displayMessage}</span>
    </div>
  );
}
