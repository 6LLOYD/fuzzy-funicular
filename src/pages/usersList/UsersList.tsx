import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../../utils/api";
import { useState } from "react";
import { PopupUsers } from "../../components/popupUsers/PopupUsers";

interface UserData {
  id: string;
  password: string;
  type: string;
}
export const UsersList = () => {
  const queryClient = useQueryClient();

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);

  const [selectedType, setSelectedType] = useState<string>("");

  const [newPassword, setNewPassword] = useState<string>("");
  const [oldPassword, setOldPassword] = useState<string>("");
  const {
    data: users,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["usersList"],
    queryFn: async () => {
      const response = await api.get<UserData[]>("/users");
      return response.data;
    },
  });

  const userTypeMutation = useMutation({
    mutationFn: async (newType: string) => {
      const response = await api.patch<string>(
        `/usertype/${selectedUser?.id}`,
        {
          newType: newType,
        },
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usersList"] });
      setIsPopupOpen(false);
    },
    onError: (error) => {
      console.error("ERREUR DE MUTATION :", error);
    },
  });
  const userPasswordMutation = useMutation({
    mutationFn: async ({
      oldPwd,
      newPwd,
    }: {
      oldPwd: string;
      newPwd: string;
    }) => {
      const response = await api.patch<string>(
        `/userpassword/${selectedUser?.id}`,
        {
          oldPassword: oldPwd,
          password: newPwd,
        },
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usersList"] });
    },
    onError: (error) => {
      console.error("ERREUR DE MUTATION :", error);
    },
  });
  const handleEditClick = (user: UserData) => {
    setSelectedUser(user);
    setSelectedType(user.type || "user");
    setOldPassword(user.password);
    setNewPassword("");

    setIsPopupOpen(true);
  };

  const handleUserData = (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (selectedUser && selectedType !== selectedUser.type) {
      userTypeMutation.mutate(selectedType);
    }

    if (newPassword.trim() !== "") {
      userPasswordMutation.mutate({ oldPwd: oldPassword, newPwd: newPassword });
    }

    setIsPopupOpen(false);
  };
  if (isLoading)
    return (
      <div className="text-center font-bold text-lg mt-10">
        Sablier en cours... Chargement des utilisateurs.
      </div>
    );
  if (isError)
    return (
      <div className="text-center font-bold text-red-600 mt-10 p-4 bg-[#ffcccc] border-2 border-red-600">
        Erreur : Impossible de contacter le serveur.
      </div>
    );

  return (
    <div className="retro-container max-w-4xl mx-auto p-6 shadow-[8px_8px_0px_0px_#656565] mb-12 mt-8">
      <h1 className="text-3xl font-extrabold text-center mb-6 font-serif underline">
        Administration des Utilisateurs
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border-4 border-gray-600 bg-white font-serif">
          <thead>
            <tr className="bg-[#c0c0c0] border-b-4 border-gray-600">
              <th className="p-3 border-r-2 border-gray-500 text-black font-extrabold">
                ID
              </th>
              <th className="p-3 border-r-2 border-gray-500 text-black font-extrabold">
                Mot de passe
              </th>
              <th className="p-3 border-r-2 border-gray-500 text-black font-extrabold">
                Rôle
              </th>
              <th className="p-3 text-black font-extrabold text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user, index) => (
              <tr
                key={user.id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}
              >
                <td className="p-3 border-b-2 border-r-2 border-gray-400 font-mono text-sm">
                  {user.id}
                </td>
                <td className="p-3 border-b-2 border-r-2 border-gray-400">
                  {user.password}
                </td>
                <td className="p-3 border-b-2 border-r-2 border-gray-400">
                  {user.type === "admin" ? " Admin" : " User"}
                </td>
                <td className="p-3 border-b-2 border-gray-400 text-center">
                  <button
                    className="bg-[#c0c0c0] border-2 font-bold py-1 px-2 text-sm cursor-pointer active:border-inset"
                    style={{
                      borderTopColor: "#fff",
                      borderLeftColor: "#fff",
                      borderBottomColor: "#000",
                      borderRightColor: "#000",
                    }}
                    onClick={() => handleEditClick(user)}
                  >
                    Éditer
                  </button>
                </td>
              </tr>
            ))}
            {users?.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-center font-bold italic border-b-2 border-gray-400"
                >
                  Aucun utilisateur trouvé dans la base de données.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <PopupUsers
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        title={selectedUser ? `Propriétés - ${selectedUser.id}` : "Utilisateur"}
      >
        {selectedUser && (
          <div className="flex flex-col gap-4">
            <p>
              <strong>ID :</strong> {selectedUser.id}
            </p>
            <label className="font-bold">Mot de passe :</label>
            <input
              type="password"
              className="border-2 border-gray-500 p-1 inset-2 bg-white"
              placeholder="Laissez vide pour ne pas modifier"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <div className="flex flex-col gap-1 mt-2">
              <label className="font-bold">Niveau d'accès :</label>
              <select
                className="border-2 border-gray-500 p-1 inset-2 bg-white"
                value={selectedType || "user"}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="user">Utilisateur standard</option>
                <option value="admin">Administrateur</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setIsPopupOpen(false)}
                className="bg-[#c0c0c0] border-2 font-bold py-1 px-4 cursor-pointer"
                style={{
                  borderTopColor: "#fff",
                  borderLeftColor: "#fff",
                  borderBottomColor: "#000",
                  borderRightColor: "#000",
                }}
              >
                Annuler
              </button>
              <button
                onClick={handleUserData}
                className="bg-[#c0c0c0] border-2 font-bold py-1 px-4 cursor-pointer"
                style={{
                  borderTopColor: "#fff",
                  borderLeftColor: "#fff",
                  borderBottomColor: "#000",
                  borderRightColor: "#000",
                }}
              >
                Appliquer
              </button>
            </div>
          </div>
        )}
      </PopupUsers>
    </div>
  );
};
