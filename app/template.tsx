/** Opacity-only route transition: nonblocking, and safe for sticky descendants. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="route-fade">{children}</div>;
}
