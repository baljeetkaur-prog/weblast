export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* No html/body here */}
      {children}
    </>
  );
}