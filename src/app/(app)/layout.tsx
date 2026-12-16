import { FarmDataProvider } from "@/components/providers/farm-data-provider";
import { AppShell } from "@/components/layout/app-shell";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FarmDataProvider>
      <AppShell>{children}</AppShell>
    </FarmDataProvider>
  );
}
