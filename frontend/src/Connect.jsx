// Founder contacts. Shown on the sign-in screens and the About page, never in the chat.
const icon = (name) => `https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/${name}.svg`;

const LINKS = [
  ["WhatsApp", "whatsapp", "https://wa.me/254790493563"],
  ["TikTok", "tiktok", "https://www.tiktok.com/@iconicmaska"],
  ["X", "x", "https://x.com/AliowMasla75862"],
  ["LinkedIn", "linkedin", "https://www.linkedin.com/in/maslah-aliow-abdow-7258a2392"],
  ["Upwork", "upwork", "https://www.upwork.com/freelancers/~0198f79a68316299e5"],
  ["GitHub", "github", "https://github.com/Maslahaliow9"],
  ["Email", "gmail", "mailto:maslahaliow9@gmail.com"],
];

export default function Connect({ title = "Contact the founder" }) {
  return (
    <div className="connect">
      <p className="connect-title">{title}</p>
      <div className="connect-icons">
        {LINKS.map(([label, name, href]) => (
          <a key={name} href={href} target="_blank" rel="me noopener noreferrer" aria-label={label} title={label}>
            <img src={icon(name)} alt="" width="18" height="18" loading="lazy" />
          </a>
        ))}
      </div>
    </div>
  );
}
