import { useEffect, useState } from 'react';

export function useLiveClock(timeZone: string) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(`${formatted} WIB`);
      } catch {
        setTimeStr('WIB');
      }
    };

    format();
    const id = window.setInterval(format, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return timeStr;
}
