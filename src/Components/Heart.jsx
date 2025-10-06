import { useState } from "react";
import { Link } from "react-router";

const Heart = () => {
    const [formData, setFormData] = useState({
        age: 52,
        sex: 1,
        cp: 0,
        trestbps: 125,
        chol: 212,
        thalach: 168,
        exang: 0,
        oldpeak: 1,
        ca: 2,
        thal: 3,
    });

    const [prediction, setPrediction] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: parseFloat(value) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://127.0.0.1:8000/predict_heart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            setPrediction(data.prediction);
        } catch (err) {
            console.error("Error:", err);
        }
    };

    return (
        <div className="max-w-lg mx-auto p-8 bg-orange-50 shadow-xl rounded-2xl mt-10">
            <h1 className="text-3xl font-bold mb-6 text-center text-orange-700">Heart Disease Prediction</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Age:</label>
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Sex (1=Male, 0=Female):</label>
                    <input
                        type="number"
                        name="sex"
                        value={formData.sex}
                        onChange={handleChange}
                        min={0}
                        max={1}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Chest Pain Type (0=Typical, 1=Atypical, 2=Non-Anginal, 3=Asymptomatic):</label>
                    <input
                        type="number"
                        name="cp"
                        value={formData.cp}
                        onChange={handleChange}
                        min={0}
                        max={3}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Resting Blood Pressure (trestbps):</label>
                    <input
                        type="number"
                        name="trestbps"
                        value={formData.trestbps}
                        onChange={handleChange}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Cholesterol (mg/dl):</label>
                    <input
                        type="number"
                        name="chol"
                        value={formData.chol}
                        onChange={handleChange}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Max Heart Rate Achieved (thalach):</label>
                    <input
                        type="number"
                        name="thalach"
                        value={formData.thalach}
                        onChange={handleChange}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Exercise-Induced Chest Pain (0=No, 1=Yes):</label>
                    <input
                        type="number"
                        name="exang"
                        value={formData.exang}
                        onChange={handleChange}
                        min={0}
                        max={1}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Heart Stress Level</label>
                    <input
                        type="number"
                        step="0.1"
                        name="oldpeak"
                        value={formData.oldpeak}
                        onChange={handleChange}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Number of Major Blood Vessels (0-3):</label>
                    <input
                        type="number"
                        name="ca"
                        value={formData.ca}
                        onChange={handleChange}
                        min={0}
                        max={3}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>
                <div>
                    <label className="block text-orange-800 font-medium mb-1">Thalassemia Type (1=Normal, 2=Fixed, 3=Reversible):</label>
                    <input
                        type="number"
                        name="thal"
                        value={formData.thal}
                        onChange={handleChange}
                        min={1}
                        max={3}
                        className="w-full border-2 border-orange-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500 transition duration-200"
                    />
                </div>

                <div className="flex gap-x-4"> <button
                    type="submit"
                    className="btn   bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition duration-300"
                >
                    Predict
                </button>

                <Link to='/start'><button className="btn text-red-400">Back</button></Link>
                
                </div>
               
            </form>

            {prediction !== null && (
                <div className="mt-6 p-5 bg-orange-100 border-l-4 border-orange-500 rounded-lg">
                    <h2 className="text-xl font-bold text-orange-700 mb-2">Prediction Result:</h2>
                    <p className="text-orange-800">
                        {prediction === 1 ? "High Risk of Heart Disease" : "Low Risk of Heart Disease"}
                    </p>
                </div>
            )}
        </div>
    );
};

export default Heart;
