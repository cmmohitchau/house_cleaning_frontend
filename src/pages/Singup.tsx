import { signup } from "@/apis/AuthApis";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";



const SignupPage = () => {
  const [name , setName] = useState("");
  const [password , setPassword] = useState("");
  const [email , setEmail ] = useState("");
  const [error , setError] = useState("");
  const [loading , setLoading] = useState(false);

  const navigate = useNavigate();

  async function  clickHandler() {
    setLoading(true);
    setError("");
    if (!email || !password ) {
      setError("Required Email or Password")
      setLoading(false);
      return;
    }
    
    try {
      const res = await signup(name , email , password);

        setError("");
        localStorage.setItem('userId' , res.user.id.toString());

        navigate("/signin");
      
            
    } catch (error : any) {
      setError(error.response?.data?.message || "Unable to Signup");
    }
    setLoading(false);  
  }

  return (
   <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md px-8 py-10">
        <h1 className="text-2xl font-bold text-center mb-6">Welcome</h1>
        <p className="text-gray-500 text-center mb-8">Sign up your account</p>

        <div className="mb-4">
          <label className="text-sm font-medium text-gray-600">Name</label>
          <input
            onChange={(e) => setName(e.target.value)}
            className="mt-1 px-3 py-2 w-full border rounded-xl outline-none focus:ring-2 focus:ring-green-400"
            type="text"
            placeholder="your Name"
          />
        </div>

         <div className="mb-4">
          <label className="text-sm font-medium text-gray-600">Email</label>
          <input
            className="mt-1 px-3 py-2 w-full border rounded-xl outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

       <div className="mb-6">
          <label className="text-sm font-medium text-gray-600">Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 px-3 py-2 w-full border rounded-xl outline-none focus:ring-2 focus:ring-green-400"
            type="password"
            placeholder="••••••••"
          />
        </div>

        

        {error && (
          <p className="text-sm flex justify-center text-red-500 mb-4">{error}</p>
        )}
        

        <button
          className="bg-green-500 w-full py-3 rounded-xl flex justify-center text-white font-semibold hover:bg-green-600 transition-all duration-200"
          onClick={clickHandler}
        >
          {!loading ? "Sign up" : 
            <p>Signing up...............</p>
          }
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link to="/signin" className="text-green-600 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;