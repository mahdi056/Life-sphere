import { useState } from "react";
import { Link } from "react-router";

const Crime = () => {
  const [formData, setFormData] = useState({
    incident_month: "",
    incident_weekday: "",
    part_of_the_day: "",
    incident_place: "",
    incident_district: "",
    incident_division: ""
  });

  const [prediction, setPrediction] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "incident_month" ? Number(value) : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/predict_crime_risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setPrediction(`Risk Level: ${data.risk_level}`);
    } catch (err) {
      console.error(err);
      setPrediction("Error predicting crime risk");
    }
  };

  return (
    <div className="p-6 min-h-screen bg-red-50 flex flex-col items-center">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl border-2 border-red-400">
        <h2 className="text-2xl font-bold mb-6 text-center text-red-700">Crime Risk Prediction</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Incident Month */}
          <div>
            <label className="block mb-1 font-semibold text-red-800">Incident Month</label>
            <select
              name="incident_month"
              value={formData.incident_month}
              onChange={handleChange}
              required
              className="border-2 border-red-300 p-2 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 hover:border-red-500 transition"
            >
              <option value="">select month</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
          </div>

          {/* Weekday */}
          <div>
            <label className="block mb-1 font-semibold text-red-800">Incident Weekday</label>
            <select
              name="incident_weekday"
              value={formData.incident_weekday}
              onChange={handleChange}
              required
              className="border-2 border-red-300 p-2 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 hover:border-red-500 transition"
            >
              <option value="">select day</option>
              {["monday","tuesday","wednesday","thursday","friday","saturday","sunday"].map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>

          {/* Part of the Day */}
          <div>
            <label className="block mb-1 font-semibold text-red-800">Part of the Day</label>
            <select
              name="part_of_the_day"
              value={formData.part_of_the_day}
              onChange={handleChange}
              required
              className="border-2 border-red-300 p-2 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 hover:border-red-500 transition"
            >
              <option value="">select part</option>
              {["morning", "afternoon", "evening", "night"].map(part => (
                <option key={part} value={part}>{part}</option>
              ))}
            </select>
          </div>

          {/* Place */}
          <div>
            <label className="block mb-1 font-semibold text-red-800">Incident Place</label>
            <input
              type="text"
              name="incident_place"
              value={formData.incident_place}
              onChange={handleChange}
              placeholder="enter place (lowercase)"
              required
              className="border-2 border-red-300 p-2 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 hover:border-red-500 transition"
            />
          </div>

          {/* District */}
          <div>
            <label className="block mb-1 font-semibold text-red-800">Incident District</label>
            <input
              type="text"
              name="incident_district"
              value={formData.incident_district}
              onChange={handleChange}
              placeholder="enter district (lowercase)"
              required
              className="border-2 border-red-300 p-2 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 hover:border-red-500 transition"
            />
          </div>

          {/* Division */}
          <div>
            <label className="block mb-1 font-semibold text-red-800">Incident Division</label>
            <input
              type="text"
              name="incident_division"
              value={formData.incident_division}
              onChange={handleChange}
              placeholder="enter division (lowercase)"
              required
              className="border-2 border-red-300 p-2 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 hover:border-red-500 transition"
            />
          </div>

          <div className="flex gap-x-4">
            <button
            type="submit"
            className="btn bg-red-600 text-white px-4 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Predict
          </button>

          <Link to='/start'><button className="btn text-red-400">Back</button></Link>
          </div>

          
        </form>

        {/* Show prediction below the button */}
        {prediction && (
          <div className="mt-4 p-3 border-l-4 border-red-500 bg-red-100 rounded-lg text-red-800 font-semibold">
            {prediction}
          </div>
        )}
      </div>
    </div>
  );
};

export default Crime;
