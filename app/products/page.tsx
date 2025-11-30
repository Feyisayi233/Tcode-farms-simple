"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmailSubscriptionForm } from "@/components/email-subscription-form";
import { ConsultationForm } from "@/components/consultation-form";
import { Phone, Package } from "lucide-react";

// Easy-to-edit price constant
const EGG_CRATE_PRICE = 4900;

export default function ProductsPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Products & Services
          </h1>
          <p className="text-xl text-gold font-semibold">
            Quality poultry products and expert consulting services
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* Table Eggs */}
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Image
                    src="https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=800&q=80"
                    alt="Crates of eggs stacked"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                  />
                </div>
                <CardContent className="p-6 flex flex-col justify-center">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-3xl text-primary">
                      Table Eggs
                    </CardTitle>
                  </CardHeader>
                  <p className="text-gray-700 mb-4">
                    Fresh, high-quality table eggs. Each crate contains 30 pieces of
                    premium eggs from our healthy layers.
                  </p>
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-2">Price per crate (30 pieces):</p>
                    <p className="text-4xl font-bold text-primary">
                      ₦{EGG_CRATE_PRICE.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://wa.me/2349158445714?text=Hello!%20I%27m%20interested%20in%20ordering%20table%20eggs."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full sm:w-auto">
                        <Phone className="h-4 w-4 mr-2" />
                        Order via WhatsApp
                      </Button>
                    </a>
                    <a href="tel:+2349158445714">
                      <Button variant="outline" className="w-full sm:w-auto">
                        Call to Order
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </div>
            </Card>

            {/* Point-of-Lay Birds */}
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Image
                    src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
                    alt="Point of lay birds"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                  />
                </div>
                <CardContent className="p-6 flex flex-col justify-center">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-3xl text-primary">
                      Point-of-Lay Birds
                    </CardTitle>
                  </CardHeader>
                  <p className="text-gray-700 mb-4">
                    Healthy, well-cared-for birds aged 14–18 weeks, ready to start
                    laying. Perfect for starting or expanding your layer operation.
                  </p>
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-2">Availability:</p>
                    <p className="text-lg font-semibold text-primary">
                      Subscribe to be notified when available
                    </p>
                  </div>
                  <EmailSubscriptionForm productName="Point-of-Lay Birds" />
                </CardContent>
              </div>
            </Card>

            {/* Spent/Old Layers */}
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Image
                    src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
                    alt="Spent layers"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                  />
                </div>
                <CardContent className="p-6 flex flex-col justify-center">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-3xl text-primary">
                      Spent/Old Layers
                    </CardTitle>
                  </CardHeader>
                  <p className="text-gray-700 mb-4">
                    Quality spent layers available for purchase. These birds have
                    completed their productive laying cycle and are suitable for
                    various purposes.
                  </p>
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-2">Availability:</p>
                    <p className="text-lg font-semibold text-primary">
                      Subscribe to be notified when available
                    </p>
                  </div>
                  <EmailSubscriptionForm productName="Spent/Old Layers" />
                </CardContent>
              </div>
            </Card>

            {/* Farm Setup & Consulting */}
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Image
                    src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
                    alt="Farm consulting"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                  />
                </div>
                <CardContent className="p-6 flex flex-col justify-center">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-3xl text-primary">
                      Farm Setup & Consulting Services
                    </CardTitle>
                  </CardHeader>
                  <p className="text-gray-700 mb-4">
                    Leverage our 15 years of experience to set up your own poultry
                    farm. We offer comprehensive consulting services covering:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                    <li>Farm design and layout planning</li>
                    <li>Equipment selection and sourcing</li>
                    <li>Bird selection and management</li>
                    <li>Feed and nutrition planning</li>
                    <li>Disease prevention and health management</li>
                    <li>Business planning and financial projections</li>
                  </ul>
                  <Button
                    onClick={() => setConsultationOpen(true)}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Book Consultation
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <ConsultationForm
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
      />
    </div>
  );
}

