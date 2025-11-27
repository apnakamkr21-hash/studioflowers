"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sprout,
  Tag,
  UploadCloud,
  BarChartBig,
  History,
  Gem,
  Settings,
} from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems = [
  {
    href: "/dashboard",
    icon: <LayoutDashboard />,
    label: "Dashboard",
  },
  {
    href: "/dashboard/purchase/new",
    icon: <Sprout />,
    label: "New Purchase",
  },
  {
    href: "/dashboard/sales/new",
    icon: <Tag />,
    label: "New Sale",
  },
  {
    href: "/dashboard/pauti-upload",
    icon: <UploadCloud />,
    label: "Upload PAUTI",
  },
  {
    href: "/dashboard/analytics",
    icon: <BarChartBig />,
    label: "Analytics",
  },
  {
    href: "/dashboard/history",
    icon: <History />,
    label: "History",
  },
];

const secondaryNavItems = [
    {
    href: "/subscriptions",
    icon: <Gem />,
    label: "Subscriptions",
  },
  {
    href: "/settings",
    icon: <Settings />,
    label: "Settings",
  },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full">
      <SidebarMenu className="flex-1">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <Link href={item.href}>
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarMenu>
        {secondaryNavItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <Link href={item.href}>
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </div>
  );
}
