import Image from "next/image";
import { CheckCircle2, MapPin, Users, Package, Award, Calendar } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Tcode Farms</h1>
          <p className="text-xl text-gold font-semibold">
            From Hatch to Harvest – We Deliver Excellence
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Our Story</h2>
              <p className="text-gray-700 text-lg mb-4">
                Tcode Farms has been a cornerstone of the poultry industry in Lagos
                State for over 15 years. What started as a small operation has grown
                into one of the largest layer farms in the state, with 7,000 layers
                producing high-quality eggs for the Lagos market.
              </p>
              <p className="text-gray-700 text-lg mb-4">
                Our commitment to excellence, quality, and sustainable farming
                practices has made us a trusted name in the poultry industry. We
                take pride in every aspect of our operation, from the care of our
                birds to the delivery of fresh eggs to our customers.
              </p>
              <p className="text-gray-700 text-lg">
                Located in Oriokuta, Imota, Lagos State, we are strategically
                positioned to serve the Lagos market efficiently, ensuring that our
                products reach customers fresh and in perfect condition.
              </p>
            </div>
            <div>
              <Image
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
                alt="Farm exterior"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-gray-50 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Our Achievements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">
                  Largest in Lagos
                </h3>
                <p className="text-gray-600">
                  One of the largest layer farms in Lagos State
                </p>
              </div>
              <div className="text-center">
                <Package className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">
                  110 Crates Daily
                </h3>
                <p className="text-gray-600">
                  Supplies 110 crates daily to Lagos market
                </p>
              </div>
              <div className="text-center">
                <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">
                  15 Years Experience
                </h3>
                <p className="text-gray-600">
                  Over a decade and a half in the business
                </p>
              </div>
            </div>
          </div>

          {/* Farm Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Farm Details</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Location:</strong>
                    <p className="text-gray-700">
                      Oriokuta, Imota, Lagos State, Nigeria
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Farm Size:</strong>
                    <p className="text-gray-700">7,000 layers in production</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Package className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Daily Production:</strong>
                    <p className="text-gray-700">110 crates of fresh eggs</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Calendar className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Years in Business:</strong>
                    <p className="text-gray-700">15 years</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <Image
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80"
                alt="Layers in battery cages"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Values */}
          <div>
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Quality First
                  </h3>
                  <p className="text-gray-700">
                    We maintain the highest standards in all our operations, ensuring
                    that every product meets our strict quality criteria.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Customer Satisfaction
                  </h3>
                  <p className="text-gray-700">
                    Our customers are at the heart of everything we do. We strive to
                    exceed expectations with every interaction.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Sustainable Practices
                  </h3>
                  <p className="text-gray-700">
                    We are committed to sustainable farming practices that protect the
                    environment while ensuring the welfare of our birds.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Innovation
                  </h3>
                  <p className="text-gray-700">
                    We continuously invest in modern farming techniques and
                    technology to improve efficiency and product quality.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

