import { useState } from "react";
import { Link } from "react-router";

const API_URL = "http://127.0.0.1:8000/predict";

const Models = () => {
  const questions = [
    "I recycle regularly.",
    "I try to reduce water consumption at home.",
    "I avoid single-use plastics when possible.",
    "I use energy-efficient appliances.",
    "I prefer walking, cycling, or public transport over driving.",
    "I participate in community clean-up activities.",
    "I try to reduce food waste.",
    "I look for eco-friendly product labels when shopping.",
    "I understand how my lifestyle affects climate change.",
    "I turn off lights and devices when not in use.",
    "I support policies that protect the environment.",
    "I learn about global warming and climate solutions.",
    "I compost organic waste when I can.",
    "I avoid products that harm biodiversity.",
    "I limit flights or long car trips to cut emissions.",
    "I encourage others to adopt sustainable habits.",
    "I monitor my household’s environmental impact.",
    "I join tree-planting or greening programs.",
    "I reuse or repurpose items instead of buying new.",
    "I choose local or sustainably sourced food.",
    "I use water-saving techniques in gardening.",
    "I prefer digital documents over printing.",
    "I support renewable energy solutions.",
    "I minimize harsh chemical use at home.",
    "I consider environmental impact before purchasing.",
    "I keep up with climate change news.",
    "I sign or donate to environmental campaigns."
  ];

  const initialState = {
    Sex: "Female",
    Age: "18",
    Grade: "2",
    Have_you_taken_an_environmental_education_course: "No",
    Have_you_taken_a_global_warming_and_climate_course: "No",
    Have_you_taken_an_Environmental_Literacy_course: "No",
    Income_status: "1",
    Did_you_go_to_pre_school_education: "1",
    Where_you_live: "City",
    Your_number_of_siblings: "0",
    ...Object.fromEntries(questions.map((_, i) => [`Q_${i + 1}`, "Neutral"]))
  };

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const setField = (name, value) =>
    setFormData(prev => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const payload = {
      ...formData,
      Age: parseInt(formData.Age, 10),
      Grade: parseInt(formData.Grade, 10),
      Income_status: parseInt(formData.Income_status, 10),
      Did_you_go_to_pre_school_education: parseInt(formData.Did_you_go_to_pre_school_education, 10),
      Your_number_of_siblings: parseInt(formData.Your_number_of_siblings, 10)
    };

    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || "Request failed");
      }

      const data = await res.json();
      setResult(data.prediction === 1 ? "Sustainable" : "Not Sustainable");
    } catch (err) {
      console.error(err);
      setError("Could not get a prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const sliderLabels = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 bg-white shadow-lg rounded-xl">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-8">
        Sustainability Assessment
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* User Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: "Sex", key: "Sex", type: "select", options: ["Female", "Male"] },
            { label: "Age", key: "Age", type: "number", min: 0, max: 120 },
            { label: "Grade", key: "Grade", type: "select", options: ["9", "10", "11", "12"] },
            { label: "Income Status", key: "Income_status", type: "select", options: ["Low", "Middle", "High"], values: ["1","2","3"] },
            { label: "Pre-school Education", key: "Did_you_go_to_pre_school_education", type: "select", options: ["Yes","No"], values: ["1","0"] },
            { label: "Where You Live", key: "Where_you_live", type: "select", options: ["City","Village","Suburban"] },
            { label: "Number of Siblings", key: "Your_number_of_siblings", type: "number", min: 0, max: 20 }
          ].map(field => (
            <div key={field.key} className="flex flex-col">
              <label className="font-medium mb-1">{field.label}</label>
              {field.type === "select" ? (
                <select
                  value={formData[field.key]}
                  onChange={e => setField(field.key, field.values ? e.target.value : e.target.value)}
                  className="p-2 border rounded shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                >
                  {field.options.map((opt, idx) => (
                    <option key={idx} value={field.values ? field.values[idx] : opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="number"
                  min={field.min}
                  max={field.max}
                  value={formData[field.key]}
                  onChange={e => setField(field.key, e.target.value)}
                  className="p-2 border rounded shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                />
              )}
            </div>
          ))}
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {questions.map((q, i) => {
            const key = `Q_${i + 1}`;
            return (
              <div key={key} className="flex flex-col">
                <label className="font-medium mb-1">{i + 1}. {q}</label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={sliderLabels.indexOf(formData[key]) + 1}
                  onChange={e => setField(key, sliderLabels[e.target.value - 1])}
                  className="w-full accent-green-500"
                />
                <div className="text-sm text-gray-700 mt-1">Selected: <span className="font-semibold">{formData[key]}</span></div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-x-4">

           <button
          type="submit"
          disabled={loading}
          className="btn bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-md hover:shadow-lg transition"
        >
          {loading ? "Checking..." : "Check Sustainability"}
        </button>
           <Link to='/start'><button className="btn text-red-500">Back</button></Link>


        

        </div>

       
      </form>

      {error && <div className="text-red-600 font-medium mt-4 text-center">{error}</div>}
      {result && <div className="text-green-700 font-bold mt-6 text-xl text-center">Prediction: {result}</div>}
    </div>
  );
};

export default Models;
