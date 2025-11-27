import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const plans = [
  {
    name: "Basic",
    price: "Rs300",
    period: "/month",
    description: "For individuals getting started.",
    features: [
      "Record unlimited purchases",
      "PAUTI Photo Upload (10/month)",
      "Basic purchase history",
    ],
    cta: "Choose Basic",
  },
  {
    name: "Pro",
    price: "Rs499",
    period: "/month",
    description: "For professionals who need more power.",
    features: [
      "Everything in Basic",
      "Vendor-side billing",
      "Automatic commission calculator",
      "AI PAUTI Extraction (50/month)",
    ],
    cta: "Choose Pro",
    popular: true,
  },
  {
    name: "Premium",
    price: "Rs799",
    period: "/month",
    description: "For power users and businesses.",
    features: [
      "Everything in Pro",
      "Advanced analytics & reports",
      "Unlimited AI PAUTI Extractions",
      "Export data to PDF/Excel",
    ],
    cta: "Choose Premium",
  },
];

export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col gap-8 items-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline tracking-tight sm:text-4xl">
          Choose the Right Plan for You
        </h1>
        <p className="mt-2 text-muted-foreground">
          Simple, transparent pricing. No hidden fees.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl w-full">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col ${plan.popular ? "border-primary shadow-lg" : ""}`}
          >
            <CardHeader>
              <CardTitle className="font-headline">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div>
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-2 shrink-0 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
