
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Leaf, Zap, BrainCircuit, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Logo from "@/components/logo";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-flowers");

  const features = [
    {
      icon: <Star className="w-6 h-6 text-primary" />,
      title: "New Feature",
      description: "Describe the new feature here.",
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Digital PAUTI",
      description: "Generate digital bills instantly. No more paperwork.",
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-primary" />,
      title: "AI-Powered Uploads",
      description: "Snap a photo of a PAUTI and let AI extract the details.",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-primary" />,
      title: "Commission Calculator",
      description: "Automatically calculate commissions for vendor sales.",
    },
    {
      icon: <Leaf className="w-6 h-6 text-primary" />,
      title: "Analytics",
      description: "Gain insights into your purchases, sales, and profits.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <Link href="#" className="flex items-center justify-center">
          <Logo />
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">
              Login
            </Link>
          </Button>
           <Button variant="outline" asChild>
            <Link href="/dashboard">
              Create new account
            </Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  data-ai-hint={heroImage.imageHint}
                  width={1200}
                  height={800}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square shadow-xl"
                />
              )}
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Streamline Your Flower Business with FlowerFlow
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    From purchase to sale, manage your entire flower business
                    with our all-in-one platform. Built for the modern flower
                    trader.
                  </p>
                </div>
                <div className="w-full max-w-sm space-y-2">
                   <Button asChild size="lg">
                      <Link href="/dashboard">
                        Start Your Free Trial
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  <p className="text-xs text-muted-foreground">
                    No credit card required.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  Features to Grow Your Business
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Everything you need to manage your flower mandi business more
                  efficiently and profitably.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-12 py-12 lg:grid-cols-2 lg:gap-16">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4"
                >
                  <div className="bg-primary/10 p-3 rounded-full">
                    {feature.icon}
                  </div>
                  <div className="grid gap-1">
                    <h3 className="text-lg font-bold font-headline">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} FlowerFlow. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
