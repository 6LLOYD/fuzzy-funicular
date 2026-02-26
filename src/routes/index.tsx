import { createFileRoute, redirect } from "@tanstack/react-router";
import { Home } from "../pages/home/Home";
import { useAuthStore } from "../store/authStore";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const { token } = useAuthStore.getState();

    if (!token) {
      throw redirect({
        to: "/login",
      });
    }
  },
  component: Home,
});
