import { createService } from "@/apis/ServiceApi";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export interface ServiceInerface {
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
}

export const CreateService = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");

  const navigate = useNavigate();

  const clickSubmit = async () => {
    try {
      const serviceData = await createService({
        name,
        description,
        price : Number(price),
        durationMinutes: Number(durationMinutes),
      });

      console.log("Service created:", serviceData);
      navigate("/services");
    } catch (err) {
      console.error("Error creating service:", err);
      alert("Failed to create service");
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <Card className="shadow-sm border">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">
            Create New Service
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Service Name */}
          <div className="space-y-1">
            <Label>Service Name</Label>
            <Input
              type="text"
              placeholder="Enter service name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="space-y-1">
            <Label>Description</Label>
            <Textarea
              placeholder="Enter service description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Price */}
          <div className="space-y-1">
            <Label>Price (₹)</Label>
            <Input
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice((e.target.value))}
            />
          </div>

          {/* Duration */}
          <div className="space-y-1">
            <Label>Duration (in minutes)</Label>
            <Input
              type="number"
              placeholder="Enter duration"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes((e.target.value))}
            />
          </div>

          {/* Submit Button */}
          <Button className="w-full py-2" onClick={clickSubmit}>
            Create Service
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
