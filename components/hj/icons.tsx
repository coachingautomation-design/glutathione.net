const icon = (paths: React.ReactNode, width = 2) =>
  function Icon({ className = 'h-4 w-4', strokeWidth = width }: { className?: string; strokeWidth?: number }) {
    return (
      <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {paths}
      </svg>
    );
  };

export const Arrow = icon(<path d="M5 12h14m-7-7 7 7-7 7" />);
export const Check = icon(<path d="M20 6 9 17l-5-5" />, 3);
export const Chevron = icon(<path d="m6 9 6 6 6-6" />);
export const Alert = icon(<><circle cx="12" cy="12" r="10" /><path d="M12 8v4m0 4h.01" /></>, 2.5);
export const Award = icon(<><circle cx="12" cy="8" r="6" /><path d="m15.5 12.9 1.5 8.6-5-3-5 3 1.5-8.6" /></>);
export const Tag = icon(<><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z" /><path d="M7.5 7.5h.01" /></>);
