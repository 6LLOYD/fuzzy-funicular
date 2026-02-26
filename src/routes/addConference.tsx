import { createFileRoute, redirect } from "@tanstack/react-router";
import { useAuthStore } from "../store/authStore";
import { api } from "../utils/api";
import { AddConference } from "../pages/addConference/AddConference";

export const Route = createFileRoute("/addConference")({

  beforeLoad: async () => {
    const { token } = useAuthStore.getState();

    if (!token) {
      throw redirect({
        to: "/login",
      });
    }

    // try {
    //   const response = await api.get<{ isAdmin: boolean }>("/isadmin");

    //   if (response.data.isAdmin === false) {
    //     throw redirect({
    //       to: "/", 
    //     });
    //   }
    // } catch (error) {

    //   throw redirect({
    //     to: "/",
    //   });
    // }
  },
  component: AddConference,
});