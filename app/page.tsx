import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Users, Package, Award } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=1920&q=80"
            alt="Tcode Farms - Poultry Farm"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/80"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Tcode Farms
          </h1>
          <p className="text-xl md:text-3xl text-gold font-semibold mb-8">
            From Hatch to Harvest – We Deliver Excellence
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Award className="h-8 w-8 text-gold mx-auto mb-2" />
              <p className="text-white font-semibold">
                One of the largest layer farms in Lagos State
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Package className="h-8 w-8 text-gold mx-auto mb-2" />
              <p className="text-white font-semibold">
                Supplies 110 crates daily to Lagos
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Users className="h-8 w-8 text-gold mx-auto mb-2" />
              <p className="text-white font-semibold">15 years in business</p>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/products">
              <Button size="lg" variant="gold" className="text-lg px-8">
                View Our Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              About Tcode Farms
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Located in Oriokuta, Imota, Lagos State, Tcode Farms is a leading
              poultry farm with 7,000 layers, dedicated to delivering excellence
              in every aspect of our operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
                alt="Farm exterior"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary">Our Farm</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>7,000 layers</strong> in production
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>110 crates</strong> of fresh eggs supplied daily
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>15 years</strong> of experience in the industry
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Located in <strong>Oriokuta, Imota, Lagos State</strong>
                  </span>
                </li>
              </ul>
              <Link href="/about">
                <Button variant="outline" className="mt-6">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Products & Services
            </h2>
            <p className="text-lg text-gray-600">
              Quality poultry products and expert consulting services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">
                  Table Eggs
                </h3>
                <p className="text-gray-600 mb-4">
                  Fresh eggs, crate of 30 pieces
                </p>
                <p className="text-2xl font-bold text-primary mb-4">
                  ₦4,900
                </p>
                <Link href="/products">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">
                  Point-of-Lay Birds
                </h3>
                <p className="text-gray-600 mb-4">
                  14–18 weeks old, ready to lay
                </p>
                <Link href="/products">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">
                  Spent/Old Layers
                </h3>
                <p className="text-gray-600 mb-4">
                  Quality spent layers available
                </p>
                <Link href="/products">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">
                  Consulting Services
                </h3>
                <p className="text-gray-600 mb-4">
                  Farm setup & consulting expertise
                </p>
                <Link href="/products">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/products">
              <Button size="lg" variant="default">
                View All Products & Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

