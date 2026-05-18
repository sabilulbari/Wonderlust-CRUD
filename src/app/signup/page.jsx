"use client";

import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "../lib/auth-client";
import { toast } from "react-toastify";
import { redirect } from "next/dist/server/api-utils";

const Signup = () => {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const inputData = Object.fromEntries(formData.entries());
    
    const { data, error } = await authClient.signUp.email({
        name: inputData.name, 
        email: inputData.email, 
        password: inputData.password, 
        image: inputData.image, 
        callbackURL: "/login",
    });
    if(error) {
        toast.error(error.message);
    }else {
        toast.success(`Account created successfully! ${data.user.name}`);
        redirect("/login");
    }
  };
  const handleGoogleLogin = async () => {
      const { data, error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
      if (data) {
          toast.success(`Logged in successfully! ${data?.user?.name}`);
      }else{
          toast.error(error.message);
      }
    };

  return (
    <div className="bg-gray-50 space-y-8 py-12">
      <div className="">
        <h2 className="text-center text-4xl font-medium">Create your account</h2>
        <p className="text-center">Start your adventure with Wanderlust</p>
      </div>
      <div className="flex justify-center items-center h-screen/2 ">
        <Form className="flex w-120 flex-col gap-4 bg-white border border-gray-100 shadow-md p-8 " onSubmit={onSubmit}>
          {/* Name */}
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Full Name</Label>
            <Input placeholder="Enter your name" className="rounded-none bg-gray-100" />
            <FieldError />
          </TextField>
          {/* Photo URL */}
          <TextField
            isRequired
            name="image"
            validate={(value) => {
              if (!value.startsWith("https://")) {
                return "Please enter a valid image URL";
              }
              return null;
            }}
          >
            <Label>Photo URL</Label>
            <Input placeholder="Enter photo URL" className="rounded-none bg-gray-100" />
            <FieldError />
          </TextField>
          {/* email */}
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }

              return null;
            }}
          >
            <Label>Email Address</Label>
            <Input placeholder="Enter your email" className="rounded-none bg-gray-100" />
            <FieldError />
          </TextField>
          {/* password */}
          <TextField
            isRequired
            minLength={8}
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }
              if (!/[0-9]/.test(value)) {
                return "Password must contain at least one number";
              }

              return null;
            }}
          >
            <Label>Password</Label>
            <Input placeholder="Create a password" className="rounded-none bg-gray-100" />
            <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
            <FieldError />
          </TextField>
          {/* confirm password */}
          <TextField
            isRequired
            minLength={8}
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }
              if (!/[0-9]/.test(value)) {
                return "Password must contain at least one number";
              }

              return null;
            }}
          >
            <Label>Confirm Password</Label>
            <Input placeholder="Confirm your password" className="rounded-none bg-gray-100" />
            <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
            <FieldError />
          </TextField>

          <div className="flex gap-2">
            <Button onSubmit={onSubmit} className={"w-full rounded-none bg-[#14A0C1]"} type="submit">
              Create Account
            </Button>
          </div>
          <div>
            <div className="lp-divider" style={{ width: "100%", textAlign: "center", borderTop: "1px solid rgb(238, 238, 238)", lineHeight: 0, margin: "2px 0px" }}>
              <span style={{ background: "#fff", padding: "0 8px", color: "#aaa", fontSize: "11px" }}>or</span>
            </div>
            <div className="mt-4">
              <Button onClick={handleGoogleLogin} className="w-full rounded-none border border-gray-200" variant="outline">
                <FcGoogle />
                Continue with Google
              </Button>
            </div>
            <div className="text-center mt-4">
              <p>
                <span className="text-[14px] text-gray-500">Already have an account?</span>
                <a href="/login" className="text-[#14A0C1] hover:underline">
                  {" "}
                  Sign in
                </a>
              </p>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Signup;
