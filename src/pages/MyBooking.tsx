import { bookingByCustomerId } from "@/apis/BookingApis";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const MyBooking = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const userId = Number(localStorage.getItem("userId"));

  useEffect(() => {
    async function fetchBookings() {
      if (!userId) return;

      const response = await bookingByCustomerId(userId);
      console.log("Bookings fetched:", response);
      setBookings(response);
    }

    fetchBookings();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-10">
      <Card className="shadow-sm border">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">
            My Bookings
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableCaption>Your personal bookings.</TableCaption>

            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold">Booking ID</TableHead>
                <TableHead className="font-semibold">Service Name</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold">Address</TableHead>
                <TableHead className="font-semibold">Price</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {bookings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6">
                    No bookings found.
                  </TableCell>
                </TableRow>
              ) : (
                bookings.map((b: any) => (
                  <TableRow key={b.id}>
                    <TableCell>{b.id}</TableCell>
                    <TableCell>{b.service.name || "N/A"}</TableCell>
                    <TableCell>{b.bookingDateTime}</TableCell>
                    <TableCell>{b.address}</TableCell>
                    <TableCell>{b.service.price}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
