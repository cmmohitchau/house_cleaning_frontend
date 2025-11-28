import { getUser } from "@/apis/AuthApis";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export interface UserData {
  id : number
  name : string;
  email : string;
  passwordHash : string;
  role : "ADMIN" | "CUSTOMER" | "SERVICE_PROVIDER";
}
export const Profile =  () => {
  const [user , setUser] = useState<UserData | null >(null);

  console.log("localStorage userId : " , localStorage.getItem('userId'));
  console.log("Type of userId : " , typeof(localStorage.getItem('userId')));
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const user : any  = await getUser(Number(localStorage.getItem('userId')));
      setUser(user);
    };
    fetchUser();
  }, []);
  
  console.log("user in frontend : " , user);
  
  return (
    <div className="max-w-xl mx-auto px-4 py-6 md:py-10">
      <Card className="shadow-sm border">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">My Profile</CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1">
            <Label>Full Name</Label>
            <Input value={user?.name || ""} disabled />
          </div>

          {/* Email */}
          <div className="space-y-1">
            <Label>Email</Label>
            <Input value={user?.email || ""} disabled />
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <Label>Role</Label>
            <Input value={user?.role || ""} disabled />
          </div>

          <div className="flex justify-between">
          <Button onClick={() => navigate('/createService')}>Add Services</Button>
          <Button className="bg-red-600 hover:bg-red-700" onClick={() => navigate('/deleteService')}>Delete Services</Button>
          </div>

        </CardContent>
      </Card>
    </div>
  );
};

