import AdminSidebar from "@/components/admin/sidebar";
import AdminTopNav from "@/components/admin/top-nav";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#fdfdfe]">
            <AdminSidebar />
            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                <AdminTopNav />
                <main className="flex-1 p-12 overflow-y-auto bg-mesh bg-grid-white">
                    {children}
                </main>
            </div>
        </div>
    );
}
