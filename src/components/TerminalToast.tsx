import { Check, Terminal } from 'lucide-react';

interface TerminalToastProps {
  message: string | null;
  kind?: 'info' | 'success';
}

export function TerminalToast({ message, kind = 'success' }: TerminalToastProps) {
  if (!message) return null;

  return (
    <div className={`term-toast is-${kind}`} role="status" aria-live="polite">
      <span className="term-toast-icon" aria-hidden="true">
        {kind === 'success' ? (
          <Check size={12} strokeWidth={2.25} />
        ) : (
          <Terminal size={12} strokeWidth={2} />
        )}
      </span>
      <span className="term-toast-prompt" aria-hidden="true">
        $
      </span>
      <span className="term-toast-text">{message}</span>
    </div>
  );
}
