import { useQuery } from "@tanstack/react-query";
import { api } from "../../utils/api";
import { Header } from "../../components/header/Header";
import { Footer } from "../../components/footer/Footer";
interface Conference {
  id: string;
  title: string;
  date: string;
}
export const Home = () => {
  const {
    data: conference,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["conference"],
    queryFn: async () => {
      const response = await api.get<Conference[]>("/conferences");
      console.log(response);
      return response.data;
    },
  });

  if (isLoading) return <div>Chargement des données de l'API...</div>;
  if (isError)
    return <div>Erreur lors de la communication avec le serveur</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white border-2 border-black shadow-[8px_8px_0px_0px_#575757] mb-6 main-container">
      <Header />
      <div className="text-3xl font-extrabold text-center mb-6 underline flex justify-center items-center gap-3">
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

      <ul className="list-disc list-inside space-y-2 text-lg">
        {conference?.map((conf) => (
          <li
            key={conf.id}
            className="p-2 border-b border-dashed border-gray-600"
          >
            <strong>{conf.title}</strong> - <em>{conf.date}</em>
          </li>
        ))}
      </ul>
      <Footer />
    </div>
  );
};
