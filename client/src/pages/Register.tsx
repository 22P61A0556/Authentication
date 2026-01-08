import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Input, Button } from "@/components/FormElements";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function Register() {
  const { register, error, isLoading, clearError } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    clearError();
    return () => clearError();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Pass the exact object structure expected by schema
    await register(formData);
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="card">
          <h1 className="heading">Create Account</h1>
          <p className="subheading">Join us today! Enter your details below.</p>

          {error && (
            <div className="error-message">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <Input
                label="First Name"
                name="firstName"
                placeholder="first name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <Input
                label="Last Name"
                name="lastName"
                placeholder="last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="Create a password"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="you@example.com"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <div className="mt-6">
              <Button type="submit" loading={isLoading}>
                {isLoading ? "Creating Account..." : "Register"}
              </Button>
            </div>

            <p className="link-text">
              Already have an account?
              <Link href="/login">Log in here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
