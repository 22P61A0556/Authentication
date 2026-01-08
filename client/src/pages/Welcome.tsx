import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/FormElements";
import { LogOut, PartyPopper } from "lucide-react";

export default function Welcome() {
  const { user, logout, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/login");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading || !user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div
          className="card text-center"
          style={{ maxWidth: "600px", margin: "0 auto" }}
        >
          <div
            style={{
              display: "inline-flex",
              padding: "20px",
              background: "#F0FFF4",
              borderRadius: "50%",
              marginBottom: "24px",
              color: "#48BB78",
            }}
          >
            <PartyPopper size={48} />
          </div>

          <h1 className="heading" style={{ marginBottom: "16px" }}>
            Welcome, {user.firstName}!
          </h1>

          <p
            style={{
              color: "var(--color-text-muted)",
              fontSize: "1.1rem",
              marginBottom: "40px",
              lineHeight: "1.6",
            }}
          >
            You have successfully logged in.
          </p>

          <Button
            onClick={logout}
            variant="primary"
            style={{ background: "#4A5568" }}
          >
            <LogOut size={18} /> Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
