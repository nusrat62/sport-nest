"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Card,
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
  Separator,
} from "@heroui/react";
import { Check } from "@gravity-ui/icons";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";

const SignupPage = () => {
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const userData = {
      name: formData.get("name")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      password: formData.get("password")?.toString() || "",
      image: formData.get("image")?.toString() || "",
    };

    try {
      const { data, error } = await authClient.signUp.email({
        email: userData.email,
        password: userData.password,
        name: userData.name,
        image: userData.image,
      });

      if (data) {
        toast.success("Account created successfully!");
        router.push("/");
      }

      if (error) {
        toast.error(error.message || "Signup failed");
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  const handleGoogleSignIn = async () => {
    
      await authClient.signIn.social({
        provider: "google",
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md rounded-3xl border border-white/30 bg-white/90 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Account
          </h1>
          <p className="text-gray-500 mt-2">
            Join SportNest and book your favorite facilities
          </p>
        </div>

        {/* Form */}
        <Form className="flex flex-col gap-5 w-full" onSubmit={onSubmit}>
          <TextField isRequired name="name">
            <Label>Full Name</Label>
            <Input
              placeholder="Enter your full name"
              className="rounded-xl"
            />
            <FieldError />
          </TextField>

          <TextField name="image">
            <Label>Profile Image URL</Label>
            <Input
              placeholder="https://example.com/image.jpg"
              className="rounded-xl"
            />
            <FieldError />
          </TextField>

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

          <TextField
            isRequired
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8)
                return "Minimum 8 characters required";
              if (!/[A-Z]/.test(value))
                return "Need at least 1 uppercase letter";
              if (!/[0-9]/.test(value))
                return "Need at least 1 number";
              return null;
            }}
          >
            <Label>Password</Label>
            <Input
              placeholder="Enter password"
              className="rounded-xl"
            />
            <Description className="text-xs text-gray-500">
              8+ characters, 1 uppercase letter, 1 number
            </Description>
            <FieldError />
          </TextField>

          <Button
            type="submit"
            className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:scale-[1.02] transition-all duration-200"
          >
            <Check />
            Create Account
          </Button>
        </Form>

        {/* Divider */}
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
        <div className="mt-8 text-center text-sm text-gray-500">
          Already have an account?
          <Link
            href="/sign-in"
            className="ml-1 font-semibold text-blue-600 hover:text-blue-700 hover:underline transition"
          >
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default SignupPage;