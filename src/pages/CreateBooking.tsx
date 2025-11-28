import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createBooking } from "@/apis/BookingApis"; // <-- your API
import { useLocation, useNavigate } from "react-router-dom";
interface Booking {
  serviceId: number;
  bookingDateTime: string;
  address: string;
  customerId: number;
}

export const CreateBooking = () => {
  const [address, setAddress] = useState("");
  const [bookingDateTime, setBookingDateTime] = useState("");
  const [serviceId, setServiceId] = useState(0);
  const [serviceName, setServiceName] = useState("");
  const [pricing, setPricing] = useState(0);
  const navigate = useNavigate();
  const customerId = Number(localStorage.getItem("userId"));

  const { state } = useLocation();
  console.log("Received state:", state);

  useEffect(() => {
    if (state) {
      setServiceId(state.serviceId);
      setServiceName(state.serviceName);
      setPricing(state.price);

    }
  }, [state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Booking = {
      serviceId,
      bookingDateTime,
      address,
      customerId,
    };

    console.log("Booking Payload: ", payload);

    try {
      const response = await createBooking(payload);
      console.log("Booking Created:", response);
      alert("Booking created successfully!");
        navigate("/MyBooking");

    } catch (error) {
      console.error("Error:", error);
      alert("Failed to create booking");
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <Card className="shadow-sm border">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">
            Create New Booking
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Service ID */}
            <div className="space-y-1">
              <Label>Service Name</Label>
              <Input
                type="text"
                value={serviceName}
                disabled
              />
            </div>

            <div className="space-y-1">
              <Label>Service Name</Label>
              <Input
                type="text"
                value={pricing}
                disabled
              />
            </div>

            {/* Booking Date & Time */}
            <div className="space-y-1">
              <Label>Booking Date & Time</Label>
              <Input
                type="datetime-local"
                value={bookingDateTime}
                onChange={(e) => setBookingDateTime(e.target.value)}
                required
              />
            </div>

            {/* Address */}
            <div className="space-y-1">
              <Label>Address</Label>
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
                required
              />
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full">
              Create Booking
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
