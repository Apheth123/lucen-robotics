"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bot, Package, RefreshCw, Mail, Phone } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-8 w-8" />
            <h1 className="text-2xl font-bold tracking-tight">Lucen Robotics</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Smart Robots for
            <span className="block text-primary">Retail Excellence</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Revolutionizing retail operations with autonomous robots for
            inventory management and restocking
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Get in Touch
            </Button>
            <Button size="lg" variant="outline" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold tracking-tight">Our Solutions</h3>
          <p className="text-muted-foreground mt-2">
            Advanced robotics technology for modern retail
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Package className="h-12 w-12 mb-2 text-primary" />
              <CardTitle>Inventory Management</CardTitle>
              <CardDescription>
                Real-time tracking and monitoring of stock levels with precision
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Autonomous shelf scanning</li>
                <li>• Instant stock alerts</li>
                <li>• Data-driven insights</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <RefreshCw className="h-12 w-12 mb-2 text-primary" />
              <CardTitle>Automated Restocking</CardTitle>
              <CardDescription>
                Efficient and accurate product restocking operations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 24/7 operation capability</li>
                <li>• Reduced labor costs</li>
                <li>• Minimal disruption</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Bot className="h-12 w-12 mb-2 text-primary" />
              <CardTitle>Smart Integration</CardTitle>
              <CardDescription>
                Seamless integration with existing retail systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Easy deployment</li>
                <li>• Cloud connectivity</li>
                <li>• Real-time analytics</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">Contact Us</CardTitle>
              <CardDescription>
                Get in touch to learn more about our robotics solutions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 mt-0.5 text-primary" />
                  <div className="space-y-1">
                    <p className="font-medium">Email</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>
                        <a href="mailto:aphethdalmeida@gmail.com" className="hover:text-primary transition-colors">
                          aphethdalmeida@gmail.com
                        </a>
                      </p>
                      <p>
                        <a href="mailto:fiberalfu@outlook.com" className="hover:text-primary transition-colors">
                          fiberalfu@outlook.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 mt-0.5 text-primary" />
                  <div className="space-y-1">
                    <p className="font-medium">Phone</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>
                        <a href="tel:+13854654279" className="hover:text-primary transition-colors">
                          +1 (385) 465-4279
                        </a>
                      </p>
                      <p>
                        <a href="tel:+919008842219" className="hover:text-primary transition-colors">
                          +91 900 884 2219
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Lucen Robotics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
