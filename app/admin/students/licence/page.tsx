
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/layout/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import studentsData from "./data.json"
import { StudentsTable } from "@/components/tables/students-table"

export default function Page() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />

      <SidebarInset>
        <SiteHeader breadcrumbs={[
          { label: "Étudiants", href: "/admin/students" },
          { label: "Licence" },
        ]} />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Étudiants Licence
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Gérez les étudiants inscrits en cycle Licence.
                </p>
              </div>
              <StudentsTable data={studentsData} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

