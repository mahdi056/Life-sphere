import { useState } from "react";
import { Link } from "react-router";

const Movie = () => {
  const [selectedGenre, setSelectedGenre] = useState("");
  const [language, setLanguage] = useState("English");
  const [country, setCountry] = useState("USA");
  const [imdbScore, setImdbScore] = useState(7.5);
  const [recommendations, setRecommendations] = useState([]);

  const genres = [
    "Action",
    "Adventure",
    "Comedy",
    "Drama",
    "Fantasy",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "Animation",
    "Family",
    "Mystery",
    "Horror",
    "Crime",
    "History"
  ];

  const languages = ["English", "Japanese", "Spanish", "Mandarin", "French"];
  const countries = [
    "USA",
    "UK",
    "Canada",
    "New Zealand",
    "Australia",
    "Japan",
    "Spain",
    "Germany",
    "China",
    "French",
    "South Korea",
    "Hong Kong"
  ];

  const handleSubmit = async () => {
    if (!selectedGenre) {
      alert("Please select one genre.");
      return;
    }

    const response = await fetch("http://localhost:8000/recommend_movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        genres: selectedGenre, 
        language,
        country,
        imdb_score: imdbScore
      })
    });

    const data = await response.json();
    setRecommendations(data.recommended_movies || []);
  };

  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col items-center py-10">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-3xl border-2 border-yellow-400">
        <h1 className="text-2xl font-bold mb-6 text-center text-yellow-700">Movie Recommender</h1>

       
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2 text-yellow-800">Select One Genre</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {genres.map((genre) => (
              <label key={genre} className="flex items-center space-x-2 cursor-pointer hover:text-yellow-600 transition">
                <input
                  type="radio"
                  name="genre"
                  value={genre}
                  checked={selectedGenre === genre}
                  onChange={() => setSelectedGenre(genre)}
                  className="w-4 h-4 accent-yellow-500"
                />
                <span>{genre}</span>
              </label>
            ))}
          </div>
        </div>

        
        <div className="mb-4">
          <label className="block mb-1 font-semibold text-yellow-800">Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border-2 border-yellow-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none hover:border-yellow-400 transition"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold text-yellow-800">Country</label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full border-2 border-yellow-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none hover:border-yellow-400 transition"
          >
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block mb-1 font-semibold text-yellow-800">
            IMDb Score: {imdbScore}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            step="0.1"
            value={imdbScore}
            onChange={(e) => setImdbScore(parseFloat(e.target.value))}
            className="w-full accent-yellow-500"
          />
        </div>

        <div className="flex gap-x-4">

          <button
          onClick={handleSubmit}
          className="btn bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition"
        >
          Get Recommendations
        </button>


        <Link to='/start'><button className="btn text-red-400">Back</button></Link>


        </div>

        
        
      </div>

      {recommendations.length > 0 && (
        <div className="mt-10 w-full max-w-3xl">
          <h2 className="text-xl font-bold mb-4 text-yellow-700">Recommended Movies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((movie, index) => (
              <div
                key={index}
                className="bg-white shadow rounded-lg p-4 text-center border-2 border-yellow-200 hover:border-yellow-400 transition"
              >
                <p className="font-semibold text-lg text-yellow-800">{movie}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Movie;
