"use client"

import { usePathname } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { MoreHorizontal } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

const hasChildren = (items?: { name: string; url: string; items?: unknown[] }[]) =>
  Array.isArray(items) && items.length > 0

export function NavManagement({
  items,
}: {
  items: {
    name: string
    url: string
    icon: React.ReactNode
    items?: {
      name: string
      url: string
      items?: {
        name: string
        url: string
      }[]
    }[]
  }[]
}) {
  const pathname = usePathname()

  const isActive = (url: string) =>
    url !== "#" && (pathname === url || pathname.startsWith(url + "/"))

  const hasActiveChild = (children?: { name: string; url: string; items?: { name: string; url: string }[] }[]) =>
    children?.some((c) => isActive(c.url) || c.items?.some((l) => isActive(l.url))) ?? false

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Gestion</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item, index) =>
          hasChildren(item.items) ? (
            <Collapsible
              key={`${item.name}-${index}`}
              asChild
              defaultOpen={hasActiveChild(item.items)}
              className="group/subcollapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip={item.name}>
                    {item.icon}
                    <span>{item.name}</span>
                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/subcollapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items?.map((subItem, subIndex) =>
                      hasChildren(subItem.items) ? (
                        <Collapsible
                          key={`${subItem.name}-${subIndex}`}
                          asChild
                          className="group/collapsible"
                        >
                          <SidebarMenuSubItem>
                            <CollapsibleTrigger asChild>
                              <SidebarMenuSubButton>
                                <span>{subItem.name}</span>
                                <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                              </SidebarMenuSubButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <SidebarMenuSub>
                                {subItem.items?.map((leafItem, leafIndex) => (
                                  <SidebarMenuSubItem key={`${leafItem.name}-${leafIndex}`}>
                                    <SidebarMenuSubButton asChild data-active={isActive(leafItem.url)}>
                                      <a href={leafItem.url}>
                                        <span>{leafItem.name}</span>
                                      </a>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                ))}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          </SidebarMenuSubItem>
                        </Collapsible>
                      ) : (
                        <SidebarMenuSubItem key={`${subItem.name}-${subIndex}`}>
                          <SidebarMenuSubButton asChild data-active={isActive(subItem.url)}>
                            <a href={subItem.url}>
                              <span>{subItem.name}</span>
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      )
                    )}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          ) : (
            <SidebarMenuItem key={`${item.name}-${index}`}>
              <SidebarMenuButton asChild tooltip={item.name}>
                <a href={item.url}>
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        )}
        <SidebarMenuItem>
          <SidebarMenuButton className="text-sidebar-foreground/70">
            <MoreHorizontal className="text-sidebar-foreground/70" />
            <span>Plus</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}
