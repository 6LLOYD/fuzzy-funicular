import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, createFileRoute, redirect } from "@tanstack/react-router";
import { api } from "../../utils/api";
import { useAuthStore } from "../../store/authStore";

export const AddConference = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    id: `conf-${Date.now()}`, 
    title: "",
    date: "",
    description: "",
    img: "",
    content: "",
    duration: "",
    design: {
      mainColor: "#0000a8",
      secondColor: "#c0c0c0", 
    },

    speakers: [{ firstname: "", lastname: "" }],
    stakeholders: [],
    osMap: {
      addressl1: "",
      addressl2: "",
      postalCode: "",
      city: "",
      coordinates: [],
    },
  });

  const addConferenceMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post("/conference", formData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conference"] });
      navigate({ to: "/" });
    },
    onError: (error) => {
      console.error("ERREUR LORS DE L'AJOUT :", error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addConferenceMutation.mutate();
  };

  return (
    <div className="retro-container max-w-2xl mx-auto p-8 shadow-[8px_8px_0px_0px_#656565] mt-12 mb-12">
      <h1 className="text-2xl font-extrabold text-center mb-6 font-serif underline">
        Nouvelle Conférence
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-serif">
        <fieldset className="border-4 border-gray-600 p-4">
          <legend className="font-bold px-2 bg-[#c0c0c0]">
            Informations Générales
          </legend>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label className="font-bold mb-1">Titre (!)</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="border-2 border-gray-500 p-2 inset-2 bg-white"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="font-bold mb-1">Date (!)</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="border-2 border-gray-500 p-2 bg-white"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="font-bold mb-1">Description (!)</label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="border-2 border-gray-500 p-2 bg-white"
                rows={3}
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="font-bold mb-1">Contenu (!)</label>
              <textarea
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                className="border-2 border-gray-500 p-2 bg-white"
                rows={5}
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="font-bold mb-1">URL de l'image (!)</label>
              <input
                type="text"
                value={formData.img}
                onChange={(e) =>
                  setFormData({ ...formData, img: e.target.value })
                }
                className="border-2 border-gray-500 p-2 bg-white"
                placeholder="https://..."
                required
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="border-4 border-gray-600 p-4">
          <legend className="font-bold px-2 bg-[#c0c0c0]">
            Apparence (Design)
          </legend>
          <div className="flex gap-8">
            <div className="flex flex-col">
              <label className="font-bold mb-1">Couleur Principale (!)</label>
              <input
                type="color"
                value={formData.design.mainColor}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    design: { ...formData.design, mainColor: e.target.value },
                  })
                }
                className="border-2 border-gray-500 cursor-pointer h-10 w-20"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="font-bold mb-1">Couleur Secondaire (!)</label>
              <input
                type="color"
                value={formData.design.secondColor}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    design: { ...formData.design, secondColor: e.target.value },
                  })
                }
                className="border-2 border-gray-500 cursor-pointer h-10 w-20"
                required
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="border-4 border-gray-600 p-4">
          <legend className="font-bold px-2 bg-[#c0c0c0]">
            Intervenant Principal
          </legend>
          <div className="flex gap-4">
            <div className="flex flex-col w-1/2">
              <label className="font-bold mb-1">Prénom (!)</label>
              <input
                type="text"
                value={formData.speakers[0].firstname}
                onChange={(e) => {
                  const newSpeakers = [...formData.speakers];
                  newSpeakers[0].firstname = e.target.value;
                  setFormData({ ...formData, speakers: newSpeakers });
                }}
                className="border-2 border-gray-500 p-2 bg-white"
                required
              />
            </div>
            <div className="flex flex-col w-1/2">
              <label className="font-bold mb-1">Nom (!)</label>
              <input
                type="text"
                value={formData.speakers[0].lastname}
                onChange={(e) => {
                  const newSpeakers = [...formData.speakers];
                  newSpeakers[0].lastname = e.target.value;
                  setFormData({ ...formData, speakers: newSpeakers });
                }}
                className="border-2 border-gray-500 p-2 bg-white"
                required
              />
            </div>
          </div>
        </fieldset>

        {addConferenceMutation.isError && (
          <div className="text-red-600 font-bold text-center mt-2 border-2 border-red-600 p-2 bg-[#ffcccc]">
            Erreur : Vérifiez les champs ou la console.
          </div>
        )}

        <button
          type="submit"
          disabled={addConferenceMutation.isPending}
          className="mt-4 bg-[#c0c0c0] border-2 font-bold py-3 px-4 cursor-pointer active:border-inset disabled:opacity-50 text-lg"
          style={{
            borderTopColor: "#fff",
            borderLeftColor: "#fff",
            borderBottomColor: "#000",
            borderRightColor: "#000",
          }}
        >
          {addConferenceMutation.isPending
            ? "Création en cours..."
            : "Disquette -> Enregistrer la conférence"}
        </button>
      </form>
    </div>
  );
};
