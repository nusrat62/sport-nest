"use client";
import { Separator } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {FcGoogle} from "react-icons/fc";
import {
  Card,
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { Check } from "@gravity-ui/icons";
import { toast } from "sonner";

const LoginPage = () => {
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const userData = {
      email: formData.get("email")?.toString() || "",
      password: formData.get("password")?.toString() || "",
    };

    try {
      const { data, error } = await authClient.signIn.email({
        email: userData.email,
        password: userData.password,
      });

      console.log({ data, error });

      if (data) {
        toast.success("Logged in successfully!");
        router.push("/");
      }

      if (error) {
        toast.error(error.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };


   const handleGoogleSignIn = async () => {
      
        await authClient.signIn.social({
          provider: "google",
        });
    };
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md rounded-3xl border border-white/20 bg-white/80 backdrop-blur-lg shadow-2xl p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Login</h1>
          <p className="text-gray-500 mt-2">
            Sign in to your account and continue booking
          </p>
        </div>

        <Form className="flex flex-col gap-5 w-full" onSubmit={onSubmit}>
          
          {/* Email */}
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
              ) {
                return "Please enter a valid email address";
              }
              return null;
            }}
          >
            <Label>Email Address</Label>
            <Input
              placeholder="john@example.com"
              className="rounded-xl"
            />
            <FieldError />
          </TextField>

          {/* Password */}
          <TextField
            isRequired
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) return "Minimum 8 characters required";
              if (!/[A-Z]/.test(value)) return "Need 1 uppercase letter";
              if (!/[0-9]/.test(value)) return "Need 1 number";
              return null;
            }}
          >
            <Label>Password</Label>
            <Input
              placeholder="Enter your password"
              className="rounded-xl"
            />
            <Description className="text-xs text-gray-500">
              8+ chars, 1 uppercase, 1 number
            </Description>
            <FieldError />
          </TextField>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl h-11"
          >
            <Check />
            Login
          </Button>
        </Form>

        <div className="flex items-center gap-4 my-6">
                  <div className="flex-1">
                    <Separator />
                  </div>
        
                  <span className="text-sm font-medium text-gray-500 whitespace-nowrap">
                    Or continue with
                  </span>
        
                  <div className="flex-1">
                    <Separator />
                  </div>
                </div>
        
                {/* Google Sign Up */}
                <Button
                  onPress={handleGoogleSignIn}
                  variant="bordered"
                  className="w-full h-12 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 transition-all duration-200 shadow-sm"
                >
                  <FcGoogle className="text-xl" />
                  <span className="font-medium text-gray-700">
                    Sign Up with Google
                  </span>
                </Button>
        

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Don’t have an account?
          <span className="text-blue-600 font-medium cursor-pointer ml-1 hover:underline">
            Sign Up
          </span>
        </div>

      </Card>
    </div>
  );
};

export default LoginPage;