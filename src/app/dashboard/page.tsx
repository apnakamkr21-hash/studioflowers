
"use client";

import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Sprout,
  Tag,
  UploadCloud,
  BarChartBig,
  History,
  Gem,
  ArrowRight,
  FileText,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/context/language-context";

export default function DashboardPage() {
  const { t } = useTranslation();
  
  const featureCards = [
    {
      title: t('newPurchase'),
      description: t('newPurchaseDesc'),
      icon: <Sprout className="w-8 h-8 text-primary" />,
      href: "/dashboard/purchase/new",
    },
    {
      title: t('newSale'),
      description: t('newSaleDesc'),
      icon: <Tag className="w-8 h-8 text-primary" />,
      href: "/dashboard/sales/new",
    },
    {
      title: t('uploadPauti'),
      description: t('uploadPautiDesc'),
      icon: <UploadCloud className="w-8 h-8 text-primary" />,
      href: "/dashboard/pauti-upload",
    },
    {
      title: t('digitalPauti'),
      description: t('digitalPautiDesc'),
      icon: <FileText className="w-8 h-8 text-primary" />,
      href: "#",
    },
    {
      title: t('analytics'),
      description: t('analyticsDesc'),
      icon: <BarChartBig className="w-8 h-8 text-primary" />,
      href: "/dashboard/analytics",
    },
    {
      title: t('transactionHistory'),
      description: t('transactionHistoryDesc'),
      icon: <History className="w-8 h-8 text-primary" />,
      href: "/dashboard/history",
    },
     {
      title: t('manageSubscription'),
      description: t('manageSubscriptionDesc'),
      icon: <Gem className="w-8 h-8 text-primary" />,
      href: "/subscriptions",
    },
    {
      title: t('settings'),
      description: t('settingsDesc'),
      icon: <Settings className="w-8 h-8 text-primary" />,
      href: "/settings",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          {t('welcomeBack')}
        </h1>
        <p className="text-muted-foreground">
          {t('welcomeSubtext')}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featureCards.map((feature) => (
          <Card
            key={feature.title}
            className="flex flex-col justify-between hover:shadow-lg transition-all active:scale-95"
          >
            <CardHeader className="flex-1">
              <div className="flex items-start gap-4">
                {feature.icon}
                <div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="link" className="p-0 h-auto ml-auto">
                <Link href={feature.href}>
                  {t('open')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
