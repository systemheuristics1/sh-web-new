// A fresh wrapper for every page, so each page mounts anew on client-side
// navigation and its animations run again (as the old keyed route outlet did).

export default function WebsiteTemplate({ children }) {
  return <div className="route-content">{children}</div>;
}
