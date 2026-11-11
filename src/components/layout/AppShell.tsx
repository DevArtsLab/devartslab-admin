import { Outlet } from "@tanstack/react-router";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ScrollToTop from "@/components/layout/ScrollToTop";
import Sidebar from "@/components/layout/Sidebar";
import { SidebarInset } from "@/components/ui/sidebar";

const AppShell = () => {
  return (
    <div className="flex h-full w-full min-w-0">
      <Sidebar />
      <SidebarInset className="flex flex-1 flex-col">
        <Header />
        <main className="mx-auto size-full max-w-360 flex-1 px-4 py-6 sm:px-6">
          <ScrollToTop />
          <Outlet />
        </main>
        <Footer />
      </SidebarInset>
    </div>
  );
};

export default AppShell;
