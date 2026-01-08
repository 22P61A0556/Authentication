import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Input, Button } from "@/components/FormElements";
import { AlertCircle } from "lucide-react";

export default function Login() {
  const { login, error, isLoading, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Clear errors when component mounts or unmounts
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
    await login(formData);
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="card">
          <h1 className="heading">Welcome Back</h1>
          <p className="subheading">Please enter your details to sign in.</p>

          {error && (
            <div className="error-message">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            
            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <div className="mt-6">
              <Button type="submit" loading={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </div>

            <p className="link-text">
              New user? 
              <Link href="/register">Register here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
