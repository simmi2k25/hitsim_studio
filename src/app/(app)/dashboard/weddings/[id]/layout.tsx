import { WorkspaceHeader } from "@/features/weddings/components/wedding-workspace";

export default function WeddingLayout({ children }: LayoutProps<"/dashboard/weddings/[id]">) {
  return (
    <>
      <WorkspaceHeader />
      {children}
    </>
  );
}
