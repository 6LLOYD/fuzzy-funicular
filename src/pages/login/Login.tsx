import { useState } from "react";
import { useAuthStore } from "../../store/authStore";
import { useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../utils/api";

export const Login = () => {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const navigate = useNavigate();
  const loginAction = useAuthStore((state) => state.login);

  const loginMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post<string>("/login", {
        id: loginEmail,
        password: loginPassword,
      });
      return response.data;
    },
    onSuccess: (data) => {
      loginAction(data);
      navigate({ to: "/" });
    },
  });
  const signupMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post<string>("/signup", {
        id: signupEmail,
        password: signupPassword,
      });
      return response.data;
    },
    onSuccess: (data) => {
      loginAction(data);
      navigate({ to: "/" });
    },
    onError: (error) => {
      console.error("ERREUR DE MUTATION :", error);
    },
  });

  const handleLoginSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    loginMutation.mutate();
  };
  const handleSignupSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    signupMutation.mutate();
  };
  return (
    <div className="flex flex-col gap-12 mb-12">
      {/* --- SECTION CONNEXION --- */}
      <div className="max-w-md w-full mx-auto p-8 shadow-[8px_8px_0px_0px_#656565] mt-12 retro-container">
        <h1 className="text-2xl font-extrabold text-center mb-6 font-serif underline">
          Identification
        </h1>

        <form
          onSubmit={handleLoginSubmit}
          className="flex flex-col gap-4 font-serif"
        >
          <div className="flex flex-col">
            <label htmlFor="login-email" className="font-bold mb-1">
              Email :
            </label>
            <input
              id="login-email"
              type="text"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="border-2 border-gray-500 p-2 inset-2 bg-white login-input"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="login-password" className="font-bold mb-1">
              Mot de passe :
            </label>
            <input
              id="login-password"
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="border-2 border-gray-500 p-2 bg-white login-input"
              required
            />
          </div>

          {loginMutation.isError && (
            <div className="text-red-600 font-bold text-center mt-2 border-2 border-red-600 p-2 bg-[#ffcccc]">
              Erreur : Identifiants incorrects.
            </div>
          )}

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="mt-4 bg-[#c0c0c0] border-2 font-bold py-2 px-4 cursor-pointer active:border-inset login-submit-button"
          >
            {loginMutation.isPending ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>
      </div>

      {/* --- SECTION INSCRIPTION --- */}
      <div className="max-w-md w-full mx-auto p-8 shadow-[8px_8px_0px_0px_#656565] retro-container">
        <h1 className="text-2xl font-extrabold text-center mb-6 font-serif underline">
          Créer un compte
        </h1>

        <form
          onSubmit={handleSignupSubmit}
          className="flex flex-col gap-4 font-serif"
        >
          <div className="flex flex-col">
            <label htmlFor="signup-email" className="font-bold mb-1">
              Email :
            </label>
            <input
              id="signup-email"
              type="text"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              className="border-2 border-gray-500 p-2 inset-2 bg-white login-input"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="signup-password" className="font-bold mb-1">
              Mot de passe :
            </label>
            <input
              id="signup-password"
              type="password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              className="border-2 border-gray-500 p-2 bg-white login-input"
              required
            />
          </div>

          {signupMutation.isError && (
            <div className="text-red-600 font-bold text-center mt-2 border-2 border-red-600 p-2 bg-[#ffcccc]">
              Erreur : Impossible de créer le compte.
            </div>
          )}

          <button
            type="submit"
            disabled={signupMutation.isPending}
            className="mt-4 bg-[#c0c0c0] border-2 font-bold py-2 px-4 cursor-pointer active:border-inset login-submit-button"
          >
            {signupMutation.isPending
              ? "Inscription en cours..."
              : "S'inscrire"}
          </button>
        </form>
      </div>
    </div>
  );
};
