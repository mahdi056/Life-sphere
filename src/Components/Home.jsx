import { Link } from "react-router";
import bannerImg from "../assets/banner.jpg";
import { useContext } from "react";
import { AuthContext } from "./Provider/AuthProvider";

const Home = () => {

  const {user} = useContext(AuthContext);
  return (
    <div className="w-full">
     
      <div
        className="w-full h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${bannerImg})`,
        }}
      >
        <div className="backdrop-blur-sm bg-black/40 p-8 rounded-lg text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Welcome to LifeSphere</h1>
          <p className="text-lg">
            Explore sustainability tips, heart health insights, personalized movie recommendations, and local crime risk analysis.
          </p>
        </div>
      </div>

      {/* Features Section */}

      <div className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          What You Can Do Here
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-red-600">Heart Health</h3>
            <p className="text-gray-600">
              Check your heart disease risk with an easy-to-use form. Get insights to stay healthy and prevent potential issues.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-yellow-600">Movie Recommender</h3>
            <p className="text-gray-600">
              Discover movies tailored to your preferred genres, language, country, and IMDb score. Find your next favorite film.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-red-700">Crime Risk</h3>
            <p className="text-gray-600">
              Analyze local crime risk based on your area, time, and other factors. Stay informed and safe.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-green-600">Sustainability</h3>
            <p className="text-gray-600">
              Learn about eco-friendly habits, sustainability scoring, and how small actions can make a big difference for the planet.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats Section */}
      <div className="py-16 px-6 bg-yellow-50">
        <h2 className="text-3xl font-bold text-center mb-12 text-yellow-700">Quick Highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-center">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-bold text-red-600">96%</h3>
            <p className="text-gray-700 mt-2">Heart Health Accuracy</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-bold text-yellow-600">1000+</h3>
            <p className="text-gray-700 mt-2">Movies in Database</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-bold text-red-700">500+</h3>
            <p className="text-gray-700 mt-2">Crime Risk Zones Covered</p>
          </div>
        </div>
      </div>

      {/* Community Testimonials Section */}
      <div className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Community Feedback</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <p className="text-gray-700 italic">"LifeSphere helped me monitor my heart health easily and the movie recommendations are spot on!"</p>
            <p className="text-gray-900 font-semibold mt-3">— Sarah J.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <p className="text-gray-700 italic">"The crime risk analysis made me more aware of my neighborhood safety. Very useful platform!"</p>
            <p className="text-gray-900 font-semibold mt-3">— Mark D.</p>
          </div>
        </div>
      </div>

      {/* Call-to-Action Section */}
      <div className="py-16 px-6 bg-red-50 text-center">
        <h2 className="text-3xl font-bold mb-4 text-red-700">Start Your Journey Today</h2>
        <p className="text-gray-700 mb-6">Explore all tools and features to make your life smarter, healthier, and safer.</p>
        {
          user && user.emailVerified ?
          ( <Link to ='/start'>  <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
          Get Started
        </button></Link>)
          :
          ( <Link to ='/login'>  <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
          Get Started
        </button></Link>)
        }
     
      </div>
    </div>
  );
};

export default Home;
