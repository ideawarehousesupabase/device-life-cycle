import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { getSession } from "@/lib/auth";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate({ from: "/" });

  useEffect(() => {
    navigate({ to: getSession() ? "/dashboard" : "/login", replace: true });
  }, [navigate]);

  return null;
}
