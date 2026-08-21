import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas md:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <TopBar />
        <main className="mx-auto max-w-5xl p-5 md:p-9">{children}</main>
      </div>
    </div>
  );
}
