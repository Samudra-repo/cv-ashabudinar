export default function SkillLogo({ id }) {
  switch (id) {
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path
            d="M17.5 3.2 21 4.9v14.2l-3.5 1.7L9 13.4l-4.2 3.2L3 15.6V8.4l1.8-1L9 10.6l8.5-7.4Z"
            strokeLinejoin="round"
          />
          <path d="M17.5 3.2v17.6" strokeLinecap="round" />
        </svg>
      )
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M10.5 10.5v5a2 2 0 0 1-3 1.7" strokeLinecap="round" />
          <path
            d="M16.5 11.2c-.4-.5-1-.7-1.7-.7-1 0-1.7.5-1.7 1.3 0 .9.8 1.2 1.8 1.5 1.1.3 1.8.7 1.8 1.6 0 1-.8 1.6-2 1.6-.9 0-1.6-.3-2.1-.9"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" strokeLinejoin="round" />
          <path d="M9.5 15V9l5 6V9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M4 3.5h16l-1.5 15L12 20.5l-6.5-2L4 3.5Z" strokeLinejoin="round" />
          <path d="M16 7.5H8.5l.4 4h6.4l-.5 4.2-2.8.8-2.8-.8-.2-1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M4 3.5h16l-1.5 15L12 20.5l-6.5-2L4 3.5Z" strokeLinejoin="round" />
          <path d="M8 7.5h8l-.4 4H9.2m6.4 0-.4 4.2-3.2.8-3.2-.8-.2-1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'ibispaint':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M15.5 4.5 19.5 8.5 9.5 18.5 4.5 19.5l1-5 10-10Z" strokeLinejoin="round" />
          <path d="m13.5 6.5 4 4" strokeLinecap="round" />
        </svg>
      )
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path
            d="M15 9.4a3.6 3.6 0 0 0-5.4.4c-1.1 1.4-1 3.5.3 4.7a3.6 3.6 0 0 0 5.1-.1"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'capcut':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M4.5 6.5 19.5 15.5M4.5 17.5 19.5 8.5" strokeLinecap="round" />
          <rect x="4" y="5" width="16" height="14" rx="2.5" />
        </svg>
      )
    case 'aftereffects':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="m7.2 15.5 2.4-7 2.4 7M7.9 13.4h3.4" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M14.2 13.3h3.2c0-1.3-.6-2.1-1.6-2.1-1 0-1.7.9-1.7 2.2 0 1.4.7 2.2 1.8 2.2.7 0 1.2-.2 1.5-.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'alightmotion':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="m9.5 15.5 2.5-7 2.5 7M10.2 13.5h3.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 12c1.5-2.8 4-4.2 5.5-4.2" strokeLinecap="round" />
        </svg>
      )
    case 'network':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="9" y="3.5" width="6" height="4.5" rx="1" />
          <rect x="3" y="16" width="6" height="4.5" rx="1" />
          <rect x="15" y="16" width="6" height="4.5" rx="1" />
          <path d="M12 8v4M6 16v-4h12v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'git':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M7 8.2v7.6M9.2 17.2c3.5-.5 7.8-2 7.8-6" strokeLinecap="round" />
        </svg>
      )
  }
}
