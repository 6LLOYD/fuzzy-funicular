import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../utils/api";
import { Header } from "../../components/header/Header";
import { Footer } from "../../components/footer/Footer";

// --- INTERFACES COMPLÈTES ---
interface Speaker {
  firstname: string;
  lastname: string;
}

interface Stakeholder {
  firstname: string;
  lastname: string;
  job: string;
  img: string;
}

interface OsMap {
  addressl1: string;
  addressl2?: string; // Parfois vide
  postalCode: string;
  city: string;
  coordinates: number[]; // Ex: [49.1193, 6.1757] pour Metz !
}

interface Design {
  mainColor: string;
  secondColor: string;
}

interface Conference {
  id: string;
  title: string;
  date: string;
  description: string;
  img: string;
  content: string;
  duration?: string;
  speakers: Speaker[];
  stakeholders: Stakeholder[];
  osMap: OsMap;
  design: Design;
}

export const Home = () => {
  const [selectedConf, setSelectedConf] = useState<Conference | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const {
    data: conferences,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["conference"],
    queryFn: async () => {
      const response = await api.get<Conference[]>("/conferences");
      return response.data;
    },
  });

  const handleOpenPopup = (conf: Conference) => {
    setSelectedConf(conf);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedConf(null);
  };

  if (isLoading)
    return (
      <div className="text-center font-bold mt-10">
        Chargement des données de l'API...
      </div>
    );
  if (isError)
    return (
      <div className="text-center font-bold text-red-600 mt-10">
        Erreur lors de la communication avec le serveur
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-[#e0e0e0] border-4 border-black shadow-[8px_8px_0px_0px_#575757] mb-6 main-container font-serif relative">
      <Header />

      <div className="text-3xl font-extrabold text-center mb-10 underline flex justify-center items-center gap-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="m12 15.4l-3.76 2.27l1-4.28l-3.32-2.88l4.38-.38L12 6.1l1.71 4.04l4.38.38l-3.32 2.88l1 4.28z"
            opacity="0.3"
          />
          <path
            fill="currentColor"
            d="m22 9.24l-7.19-.62L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27L18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27l1-4.28l-3.32-2.88l4.38-.38L12 6.1l1.71 4.04l4.38.38l-3.32 2.88l1 4.28z"
          />
        </svg>
        <h1>Centre Des Conférences</h1>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="m12 15.4l-3.76 2.27l1-4.28l-3.32-2.88l4.38-.38L12 6.1l1.71 4.04l4.38.38l-3.32 2.88l1 4.28z"
            opacity="0.3"
          />
          <path
            fill="currentColor"
            d="m22 9.24l-7.19-.62L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27L18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27l1-4.28l-3.32-2.88l4.38-.38L12 6.1l1.71 4.04l4.38.38l-3.32 2.88l1 4.28z"
          />
        </svg>
      </div>

      <div className="flex flex-col gap-8 mb-8">
        {conferences?.map((conf) => (
          <article
            key={conf.id}
            className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden"
          >
            <div
              className="p-2 border-b-4 border-black text-white flex justify-between items-center"
              style={{ backgroundColor: conf.design?.mainColor || "#0000a8" }}
            >
              <h2 className="text-xl font-extrabold m-0 truncate">
                {conf.title}
              </h2>
              <span className="bg-white text-black px-2 py-1 font-bold text-sm border-2 border-black ml-4 whitespace-nowrap">
                {conf.date}
              </span>
            </div>

            <div
              className="p-4 flex flex-col sm:flex-row gap-4"
              style={{ backgroundColor: conf.design?.secondColor || "#ffffff" }}
            >
              {conf.img && (
                <div className="sm:w-1/3 shrink-0">
                  <img
                    src={conf.img}
                    alt={`Affiche ${conf.title}`}
                    className="w-full h-auto object-cover border-4 border-black bg-white"
                  />
                </div>
              )}

              <div className="flex-1 flex flex-col justify-between bg-white/80 p-3 border-2 border-dashed border-gray-600">
                <div>
                  <p className="text-lg font-bold mb-2">Description :</p>
                  <p className="mb-4">{conf.description}</p>
                </div>

                <div className="mt-4 text-right">
                  <button
                    onClick={() => handleOpenPopup(conf)}
                    className="bg-[#c0c0c0] text-black font-extrabold px-4 py-2 active:border-inset border-2 cursor-pointer"
                    style={{
                      borderTopColor: "#fff",
                      borderLeftColor: "#fff",
                      borderBottomColor: "#000",
                      borderRightColor: "#000",
                    }}
                  >
                    Voir plus...
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Footer />

      {isPopupOpen && selectedConf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-3xl bg-[#c0c0c0] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col max-h-[90vh]">
            <div
              className="text-white px-2 py-1 flex justify-between items-center border-b-2 border-black"
              style={{
                backgroundColor: selectedConf.design?.mainColor || "#0000a8",
              }}
            >
              <h2 className="font-bold text-lg m-0 truncate pr-4">
                Dossier : {selectedConf.title}
              </h2>
              <button
                onClick={handleClosePopup}
                className="bg-[#c0c0c0] text-black font-extrabold px-2 leading-none active:border-inset cursor-pointer"
                style={{
                  borderTop: "2px solid #fff",
                  borderLeft: "2px solid #fff",
                  borderBottom: "2px solid #000",
                  borderRight: "2px solid #000",
                }}
              >
                X
              </button>
            </div>
            <div
              className="p-6 overflow-y-auto font-serif flex flex-col gap-6"
              style={{
                backgroundColor: selectedConf.design?.secondColor || "#e0e0e0",
              }}
            >
              <section className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-xl font-bold mb-2 underline">
                  À propos de l'événement
                </h3>
                <p className="whitespace-pre-line">{selectedConf.content}</p>
                {selectedConf.duration && (
                  <p className="mt-2 font-bold">
                    Durée estimée : {selectedConf.duration}
                  </p>
                )}
              </section>

              {selectedConf.stakeholders &&
                selectedConf.stakeholders.length > 0 && (
                  <section className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h3 className="text-xl font-bold mb-4 underline">
                      Intervenants & Organisateurs
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedConf.stakeholders.map((person, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 border-2 border-dashed border-gray-400 p-2"
                        >
                          {person.img ? (
                            <img
                              src={person.img}
                              alt={person.lastname}
                              className="w-12 h-12 object-cover border-2 border-black"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gray-300 border-2 border-black flex items-center justify-center font-bold">
                              ?
                            </div>
                          )}
                          <div>
                            <p className="font-bold">
                              {person.firstname} {person.lastname}
                            </p>
                            <p className="text-sm italic">{person.job}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              {selectedConf.osMap && (
                <section className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <h3 className="text-xl font-bold mb-2 underline">
                    Lieu de rendez-vous
                  </h3>
                  <div className="flex justify-between items-center">
                    <div>
                      <p>{selectedConf.osMap.addressl1}</p>
                      {selectedConf.osMap.addressl2 && (
                        <p>{selectedConf.osMap.addressl2}</p>
                      )}
                      <p className="font-bold">
                        {selectedConf.osMap.postalCode}{" "}
                        {selectedConf.osMap.city}
                      </p>
                    </div>
                    {selectedConf.osMap.coordinates &&
                      selectedConf.osMap.coordinates.length > 0 && (
                        <button
                          className="bg-[#c0c0c0] font-bold py-2 px-4 border-2 active:border-inset"
                          style={{
                            borderTopColor: "#fff",
                            borderLeftColor: "#fff",
                            borderBottomColor: "#000",
                            borderRightColor: "#000",
                          }}
                          onClick={() =>
                            alert(
                              `Coordonnées GPS: ${selectedConf.osMap.coordinates.join(", ")}`,
                            )
                          }
                        >
                          🌍 Voir sur la carte
                        </button>
                      )}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
