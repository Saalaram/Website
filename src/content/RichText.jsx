import { Link } from 'react-router-dom';

// Renders admin-entered text with two simple formats:
//   **bold text**          → bold
//   [link text](/saalaram) → link (site pages open in the app, https:// in a new tab)
// Everything else is shown as plain text (never as HTML).
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

export default function RichText({ text, strongStyle, linkStyle }) {
  const parts = String(text || '').split(TOKEN);
  return parts.map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      return <strong key={i} style={strongStyle}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith('/')) {
        return <Link key={i} to={href} style={linkStyle} onClick={() => window.scrollTo({ top: 0 })}>{label}</Link>;
      }
      if (/^https?:\/\//.test(href)) {
        return <a key={i} href={href} target="_blank" rel="noreferrer" style={linkStyle}>{label}</a>;
      }
      return label;
    }
    return part;
  });
}
