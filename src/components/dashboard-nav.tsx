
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
import { useTranslation } from "@/context/language-context";

export function DashboardNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    {
      href: "/dashboard",
      icon: <LayoutDashboard />,
      label: t('dashboard'),
    },
    {
      href: "/dashboard/purchase/new",
      icon: <Sprout />,
      label: t('newPurchase'),
    },
    {
      href: "/dashboard/sales/new",
      icon: <Tag />,
      label: t('newSale'),
    },
    {
      href: "/dashboard/pauti-upload",
      icon: <UploadCloud />,
      label: t('uploadPauti'),
    },
    {
      href: "/dashboard/analytics",
      icon: <BarChartBig />,
      label: t('analytics'),
    },
    {
      href: "/dashboard/history",
      icon: <History />,
      label: t('history'),
    },
  ];

  const secondaryNavItems = [
      {
      href: "/subscriptions",
      icon: <Gem />,
      label: t('subscriptions'),
    },
    {
      href: "/settings",
      icon: <Settings />,
      label: t('settings'),
    },
  ];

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
