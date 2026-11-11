import { RouterProvider } from "@tanstack/react-router";
import { ThemeProvider } from "@/lib/theme";

import { RoleProvider } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { router } from "./router";

function App() {
  return (
    <ThemeProvider>
      <RoleProvider>
        <TooltipProvider>
          <SidebarProvider defaultOpen>
            <RouterProvider router={router} />
            <Toaster />
          </SidebarProvider>
        </TooltipProvider>
      </RoleProvider>
    </ThemeProvider>
  );
}

export default App;
