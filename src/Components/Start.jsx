import { Link } from "react-router";

const Start = () => {
  const features = [
    {
      name: "Sustainability",
      punchline: "Tips and insights for a greener life",
      color: "bg-green-500",
      path: "/models",
    },
    {
      name: "Heart Health",
      punchline: "Monitor and maintain your heart wellness",
      color: "bg-orange-500",
      path: "/heart",
    },
    {
      name: "Movies Recommender",
      punchline: "Discover movies that match your taste",
      color: "bg-yellow-500",
      path: "/movies",
    },
    {
      name: "Crime Risk",
      punchline: "Stay informed about local safety levels",
      color: "bg-red-500",
      path: "/crime",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-12">
        Explore Our Features
      </h1>
      <div className="max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature) => (
          <Link to={feature.path} key={feature.name}>
            <div
              className={`${feature.color} rounded-lg p-8 text-white shadow-lg border-4 border-transparent hover:shadow-2xl hover:border-white transition-all duration-300 cursor-pointer`}
            >
              <h2 className="text-2xl font-bold mb-4">{feature.name}</h2>
              <p className="text-lg">{feature.punchline}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Start;
