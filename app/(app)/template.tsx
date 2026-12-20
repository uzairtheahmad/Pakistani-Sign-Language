/**
 * Re-mounts on every navigation inside the signed-in app, so each page eases
 * in. It keeps the flex column of the layout's container intact.
 */
export default function AppTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="sky-enter flex flex-1 flex-col">{children}</div>;
}
