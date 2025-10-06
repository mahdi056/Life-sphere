const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function fetchMeta() {
  const res = await fetch(`${API_URL}/meta`);
  return res.json();
}

export async function predict(features) {
  const res = await fetch(`${API_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ features }),
  });
  if (!res.ok) throw new Error("Prediction failed");
  return res.json();
}
