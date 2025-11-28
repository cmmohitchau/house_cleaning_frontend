import { allBookings } from "@/apis/BookingApis";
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

export const Bookings = () => {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    async function fetchBookings() {
      const response = await allBookings();
      setBookings(response);
      console.log("All Bookings fetched:", response);
    }
    fetchBookings();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-10">
      <Card className="shadow-sm border">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">All Bookings</CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableCaption>All bookings</TableCaption>

            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold">ID</TableHead>
                <TableHead className="font-semibold">Customer</TableHead>
                <TableHead className="font-semibold">Service</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {bookings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 text-gray-500">
                    No bookings found.
                  </TableCell>
                </TableRow>
              ) : (
                bookings.map((b: any) => (
                  <TableRow key={b.id}>
                    <TableCell>{b.id}</TableCell>
                    <TableCell>{b.customer.name || "N/A"}</TableCell>
                    <TableCell>{b.service.name || "N/A"}</TableCell>
                    <TableCell>{b.bookingDateTime || "N/A"}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          b.status === "CONFIRMED"
                            ? "bg-green-100 text-green-600"
                            : b.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {b.status}
                      </span>
                    </TableCell>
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
