import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./sidebar";

const initialForm = {
  gender: "",
  age: "",
  smoking: "",
  yellow_fingers: "",
  anxiety: "",
  peer_pressure: "",
  chronic_disease: "",
  fatigue: "",
  allergy: "",
  wheezing: "",
  alcohol_consuming: "",
  coughing: "",
  shortness_of_breath: "",
  swallowing_difficulty: "",
  chest_pain: "",
};

const yesNoFields = [
  { name: "smoking", label: "Smoking" },
  { name: "yellow_fingers", label: "Yellow Fingers" },
  { name: "anxiety", label: "Anxiety" },
  { name: "peer_pressure", label: "Peer Pressure" },
  { name: "chronic_disease", label: "Chronic Disease" },
  { name: "fatigue", label: "Fatigue" },
  { name: "allergy", label: "Allergy" },
  { name: "wheezing", label: "Wheezing" },
  { name: "alcohol_consuming", label: "Alcohol Consuming" },
  { name: "coughing", label: "Coughing" },
  { name: "shortness_of_breath", label: "Shortness of Breath" },
  { name: "swallowing_difficulty", label: "Swallowing Difficulty" },
  { name: "chest_pain", label: "Chest Pain" },
];

function FormPrediction() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
    setResult(null);
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  const emptyField = Object.entries(formData).find(
    ([, value]) => value === ""
  );

  if (emptyField) {
    setMessage("Silakan lengkapi semua data terlebih dahulu.");
    return;
  }

  setLoading(true);
  setMessage("");

  try {
    const response = await fetch("http://127.0.0.1:5000/api/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        age: Number(formData.age),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Prediksi gagal dilakukan.");
    }

    // Pindah ke halaman hasil prediksi
    navigate("/result", {
      state: {
        result: data,
        formData: formData,
      },
    });

  } catch (error) {
    setMessage(error.message || "Gagal terhubung ke server Flask.");
  } finally {
    setLoading(false);
  }
};


  const selectClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const renderYesNo = (field) => (
    <div key={field.name}>
      <label className="text-sm font-semibold text-gray-700">
        {field.label}
      </label>

      <select
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        className={selectClass}
        required
      >
        <option value="">Select an option</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-[#183C32]">
      <Sidebar />

      <main className="ml-64">
        {/* Navbar */}
        <nav className="flex h-20 items-center justify-between bg-white px-6 shadow-sm md:px-20">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#1D6B50] text-xl font-bold text-white">
              +
            </div>

            <span className="text-2xl font-bold">LungCare</span>
          </button>

          <div className="flex items-center gap-8 text-sm text-gray-600"></div>
        </nav>

        {/* Header */}
        <section
          id="home"
          className="bg-gradient-to-r from-[#EAF5EE] to-white px-6 py-14 text-center"
        >
          <span className="text-xs font-bold tracking-[3px] text-green-700">
            LUNG CANCER PREDICTION SYSTEM
          </span>

          <h1 className="mt-5 text-3xl font-bold md:text-5xl">
            Lung Health Assessment
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
            Complete the form below by entering your personal information and
            health-related attributes.
          </p>
        </section>

        {/* Form */}
        <section id="prediction" className="mx-auto max-w-5xl px-5 py-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-7">
                <span className="text-xs font-bold tracking-widest text-green-700">
                  SECTION 01
                </span>

                <h2 className="mt-2 text-xl font-bold">
                  Personal Information
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Enter your basic personal information.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Gender
                  </label>

                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={selectClass}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Age
                  </label>

                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    min="1"
                    max="120"
                    placeholder="Enter your age"
                    className={selectClass}
                    required
                  />
                </div>
              </div>
            </section>

            {/* Lifestyle Information */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-7">
                <span className="text-xs font-bold tracking-widest text-green-700">
                  SECTION 02
                </span>

                <h2 className="mt-2 text-xl font-bold">
                  Lifestyle Information
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Select the options that describe your lifestyle.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {yesNoFields.slice(0, 5).map(renderYesNo)}
                {renderYesNo(yesNoFields[8])}
              </div>
            </section>

            {/* Health Symptoms */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-7">
                <span className="text-xs font-bold tracking-widest text-green-700">
                  SECTION 03
                </span>

                <h2 className="mt-2 text-xl font-bold">
                  Health Symptoms
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Select the options based on the provided attributes.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {yesNoFields.slice(5, 8).map(renderYesNo)}
                {yesNoFields.slice(9).map(renderYesNo)}
              </div>
            </section>

            {/* Message */}
            {message && (
              <div
                className={`rounded-xl p-4 text-sm ${
                  result
                    ? "bg-green-50 text-green-800"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            {/* Submit */}
            <div className="flex flex-col items-center gap-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#1D6B50] px-8 py-4 font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#15543E] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto md:min-w-64"
              >
                {loading ? "Processing..." : "Submit Prediction →"}
              </button>

              <p className="text-center text-xs text-gray-400">
                This system provides model-based predictions, not a medical
                diagnosis.
              </p>
            </div>
          </form>

          {/* Prediction Result */}
          {result && (
            <section className="mt-10 rounded-2xl border border-green-100 bg-white p-6 shadow-sm md:p-8">
              <span className="text-xs font-bold tracking-widest text-green-700">
                PREDICTION RESULT
              </span>

              <h2 className="mt-3 text-2xl font-bold">
                Prediction Successfully Completed
              </h2>

              <div className="mt-6 rounded-xl bg-[#EAF5EE] p-6 text-center">
                <p className="text-sm font-medium text-gray-600">
                  Random Forest Classification
                </p>

                <h3
                  className={`mt-3 text-4xl font-bold ${
                    result.prediction === "YES"
                      ? "text-red-600"
                      : "text-green-700"
                  }`}
                >
                  {result.prediction}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Predicted class by the model
                </p>
              </div>

              <h3 className="mt-8 text-lg font-bold">
                Prediction Probability
              </h3>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">
                      NO
                    </span>
                    <span className="font-bold text-green-700">
                      {result.probability.NO}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-green-600 transition-all"
                      style={{ width: `${result.probability.NO}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">
                      YES
                    </span>
                    <span className="font-bold text-red-600">
                      {result.probability.YES}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-red-500 transition-all"
                      style={{ width: `${result.probability.YES}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <p className="mt-7 rounded-xl bg-gray-50 p-4 text-xs leading-6 text-gray-500">
                The results are generated by a machine learning model based
                on the submitted data. These probabilities are model outputs,
                not clinical risk estimates or a medical diagnosis. Consult
                a qualified healthcare professional for medical evaluation.
              </p>
            </section>
          )}
        </section>

        {/* Footer */}
        <footer className="bg-[#183C32] px-6 py-7 text-center text-sm text-white">
          © 2026 LungCare. Machine Learning Prediction System.
        </footer>
      </main>
    </div>
  );
}

export default FormPrediction;