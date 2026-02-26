import { createFileRoute, redirect } from "@tanstack/react-router";
import { UsersList } from "../pages/usersList/UsersList";
import { useAuthStore } from "../store/authStore";
import { api } from "../utils/api";

export const Route = createFileRoute("/usersList")({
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
  component: UsersList,
});
