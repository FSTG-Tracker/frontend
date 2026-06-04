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
      url: "dashboard",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "Analytics",
      url: "test",
      icon: <ChartBarIcon />,
    },
    {
      title: "Users",
      url: "users",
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
        {
          name: "Tronc Commun",
          url: "#",
          items: [
            { name: "GB 1", url: "#" },
            { name: "GB 2", url: "#" },
            { name: "GI 1", url: "#" },
            { name: "GI 2", url: "#" },
            { name: "GEG 1", url: "#" },
            { name: "GEG 2", url: "#" },
            { name: "BCG 1", url: "#" },
            { name: "BCG 2", url: "#" },
            { name: "GESE 1", url: "#" },
            { name: "GESE 2", url: "#" },
            { name: "GC 1", url: "#" },
            { name: "GC 2", url: "#" },
            { name: "MSD 1", url: "#" },
            { name: "MSD 2", url: "#" },
            { name: "MIPC 1", url: "#" },
            { name: "MIPC 2", url: "#" },
            { name: "GP 1", url: "#" },
            { name: "GP 2", url: "#" },
          ],
        },
        {
          name: "Licence",
          url: "#",
          items: [
            { name: "Cybersecurity 1", url: "dashboard" },
            { name: "Cybersecurity 2", url: "#" },
            { name: "Dév Web & DevOps 1", url: "#" },
            { name: "Dév Web & DevOps 2", url: "#" },
            { name: "Génie Civil 1", url: "#" },
            { name: "Génie Civil 2", url: "#" },
          ],
        },
        {
          name: "Master",
          url: "#",
          items: [
            { name: "IAII 1", url: "#" },
            { name: "IAII 2", url: "#" },
          ],
        },
        {
          name: "Cycle d'Ingénieur",
          url: "#",
          items: [
            { name: "IRISI 1", url: "#" },
            { name: "IRISI 2", url: "#" },
            { name: "SIT 1", url: "#" },
            { name: "SIT 2", url: "#" },
            { name: "IEG 1", url: "#" },
            { name: "IEG 2", url: "#" },
            { name: "IFA 1", url: "#" },
            { name: "IFA 2", url: "#" },
            { name: "GC 1", url: "#" },
            { name: "GC 2", url: "#" },
            { name: "ERME 1", url: "#" },
            { name: "ERME 2", url: "#" },
          ],
        },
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
        {
          name: "Tronc Commun",
          url: "#",
          items: [
            { name: "GB 1", url: "#" },
            { name: "GB 2", url: "#" },
            { name: "GI 1", url: "#" },
            { name: "GI 2", url: "#" },
            { name: "GEG 1", url: "#" },
            { name: "GEG 2", url: "#" },
            { name: "BCG 1", url: "#" },
            { name: "BCG 2", url: "#" },
            { name: "GESE 1", url: "#" },
            { name: "GESE 2", url: "#" },
            { name: "GC 1", url: "#" },
            { name: "GC 2", url: "#" },
            { name: "MSD 1", url: "#" },
            { name: "MSD 2", url: "#" },
            { name: "MIPC 1", url: "#" },
            { name: "MIPC 2", url: "#" },
            { name: "GP 1", url: "#" },
            { name: "GP 2", url: "#" },
          ],
        },
        {
          name: "Licence",
          url: "#",
          items: [
            { name: "Cybersecurity 1", url: "#" },
            { name: "Cybersecurity 2", url: "#" },
            { name: "Dév Web & DevOps 1", url: "#" },
            { name: "Dév Web & DevOps 2", url: "#" },
            { name: "Génie Civil 1", url: "#" },
            { name: "Génie Civil 2", url: "#" },
          ],
        },
        {
          name: "Master",
          url: "#",
          items: [
            { name: "IAII 1", url: "#" },
            { name: "IAII 2", url: "#" },
          ],
        },
        {
          name: "Cycle d'Ingénieur",
          url: "#",
          items: [
            { name: "IRISI 1", url: "#" },
            { name: "IRISI 2", url: "#" },
            { name: "SIT 1", url: "#" },
            { name: "SIT 2", url: "#" },
            { name: "IEG 1", url: "#" },
            { name: "IEG 2", url: "#" },
            { name: "IFA 1", url: "#" },
            { name: "IFA 2", url: "#" },
            { name: "GC 1", url: "#" },
            { name: "GC 2", url: "#" },
            { name: "ERME 1", url: "#" },
            { name: "ERME 2", url: "#" },
          ],
        },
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
