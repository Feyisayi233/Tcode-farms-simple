import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, FileText } from "lucide-react";

export default function ReportsPage() {
  // Placeholder for future reports - this will be populated with actual data later
  const reports = [
    {
      id: 1,
      title: "Farm Report Coming Soon",
      date: new Date().toLocaleDateString("en-NG", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      excerpt:
        "Daily farm reports will be posted here to keep you updated on our production, health status, and farm activities.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Daily Farm Reports
          </h1>
          <p className="text-xl text-gold font-semibold">
            Stay updated with our daily production and farm activities
          </p>
        </div>
      </section>

      {/* Reports Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {reports.length === 0 ? (
            <div className="text-center py-16">
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                No Reports Yet
              </h2>
              <p className="text-gray-600">
                Check back soon for daily farm reports and updates.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reports.map((report) => (
                <Card key={report.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <Calendar className="h-4 w-4" />
                      <span>{report.date}</span>
                    </div>
                    <CardTitle className="text-xl text-primary">
                      {report.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{report.excerpt}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Info Section */}
          <div className="mt-16 bg-gray-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-primary mb-4 text-center">
              About Our Reports
            </h2>
            <p className="text-gray-700 text-center max-w-3xl mx-auto">
              Our daily farm reports provide transparency into our operations,
              including production numbers, bird health status, feed consumption,
              and other important farm metrics. These reports help our customers
              and partners stay informed about the quality and consistency of our
              operations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

