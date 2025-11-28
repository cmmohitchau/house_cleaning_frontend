import { getAllServices } from "@/apis/ServiceApi";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const Services = () => {
  const [services, setServices] = useState<any[]>([]);
    const navigate = useNavigate();

  useEffect(() => {
    async function fetchServices() {
      const response = await getAllServices();
      setServices(response);
      console.log("Services fetched:", response);
    }
    fetchServices();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-semibold mb-6">Available Services</h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.length === 0 ? (
          <p className="text-gray-500 col-span-full text-center">
            No services available.
          </p>
        ) : (
          services.map((service: any) => (
            <Card key={service.id} className="shadow-sm border">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  {service.title || service.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">
                {/* Description */}
                <p className="text-gray-700">
                  {service.description || "No description provided."}
                </p>

                {/* Price */}
                <p className="font-medium">
                  Price:{" "}
                  <span className="text-blue-600">
                    ₹{service.price || "N/A"}
                  </span>
                </p>

                {/* Book Now Button */}
                <Button onClick={() =>
              navigate("/create-booking", {
                state: {
                  serviceId: service.id,
                  serviceName: service.name,
                  price: service.price,
                },
              })
            }  className="w-full">Book Now</Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
