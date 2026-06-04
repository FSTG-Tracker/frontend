"use client"

import * as React from "react"

import { NavManagement } from "./layout/nav-management"
import { NavMain } from "@/components/layout/nav-main"
import { NavSecondary } from "@/components/layout/nav-secondary"
import { NavTheme } from "@/components/nav-theme"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  LayoutDashboardIcon,
  ChartBarIcon,
  UsersIcon,
  CameraIcon,
  FileTextIcon,
  DoorOpenIcon,
  CircleHelpIcon,
  BookOpenIcon,
  CalendarIcon,
  GraduationCapIcon,
  BriefcaseIcon
} from "lucide-react"
import Image from "next/image"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/admin/dashboard",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "Analytics",
      url: "/admin/analytics",
      icon: <ChartBarIcon />,
    },
    {
      title: "Users",
      url: "/admin/users",
      icon: <UsersIcon />,
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: <CameraIcon />,
      isActive: true,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Proposal",
      icon: <FileTextIcon />,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Prompts",
      icon: <FileTextIcon />,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Get Help",
      url: "#",
      icon: <CircleHelpIcon />,
    },
  ],
  management: [
    {
      name: "Étudiants",
      url: "#",
      icon: <GraduationCapIcon />,
      items: [
        { name: "Tronc Commun", url: "/admin/students/tronc-commun" },
        { name: "Licence", url: "/admin/students/licence" },
        { name: "Master", url: "/admin/students/master" },
        { name: "Cycle d'Ingénieur", url: "/admin/students/cycle-ingenieur" },
      ],
    },
    {
      name: "Enseignants",
      url: "#",
      icon: <BriefcaseIcon />,
      items: [
        { name: "Informatique", url: "#" },
        { name: "Biologique", url: "#" },
        { name: "Mathématiques", url: "#" },
        { name: "Physique", url: "#" },
        { name: "Génie Civil", url: "#" },
      ],
    },
    {
      name: "Modules",
      url: "#",
      icon: <BookOpenIcon />,
      items: [
        { name: "Tronc Commun", url: "/admin/modules/tronc-commun" },
        { name: "Licence", url: "/admin/modules/licence" },
        { name: "Master", url: "/admin/modules/master" },
        { name: "Cycle d'Ingénieur", url: "/admin/modules/cycle-ingenieur" },
      ],
    },
    {
      name: "Salles",
      url: "#",
      icon: <DoorOpenIcon />,
      items: [
        { name: "Informatique", url: "#" },
        { name: "Biologique", url: "#" },
        { name: "Mathématiques", url: "#" },
        { name: "Physique", url: "#" },
        { name: "Génie Civil", url: "#" },
      ],
    },
    { name: "Emploi du temps", url: "#", icon: <CalendarIcon /> },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <a href="#">
                <Image
                  src="/login-background-transparent-dark.png"
                  alt="FSTracker logo"
                  width={20}
                  height={20}
                  className="size-5!"
                />
                <span className="text-base font-semibold">FSTracker</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavManagement items={data.management} />
        <NavSecondary items={data.navSecondary} className="mt-auto">
          <NavTheme />
        </NavSecondary>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
