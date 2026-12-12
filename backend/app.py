
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)
CORS(app)

# Memuat model Random Forest
model_data = joblib.load("random_forest_model.pkl")

rf = model_data["model"]
features = model_data["features"]

# Encoding gender
gender_mapping = {
    "Male": 1,
    "Female": 0
}

# Encoding jawaban Yes dan No
yes_no_mapping = {
    "Yes": 1,
    "No": 0
}


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "LungCare API berhasil dijalankan"
    })


@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "error": "Data input tidak ditemukan"
            }), 400

        # Memeriksa fitur yang belum dikirim
        missing_features = [
            feature for feature in features
            if feature not in data
        ]

        if missing_features:
            return jsonify({
                "error": "Data belum lengkap",
                "missing_features": missing_features
            }), 400

        # Memeriksa dan mengubah gender
        gender = data["gender"]

        if gender not in gender_mapping:
            return jsonify({
                "error": "Gender harus Male atau Female"
            }), 400

        # Memeriksa dan mengubah umur
        try:
            age = int(data["age"])
        except (ValueError, TypeError):
            return jsonify({
                "error": "Age harus berupa angka"
            }), 400

        if age < 1 or age > 120:
            return jsonify({
                "error": "Age harus antara 1 sampai 120"
            }), 400

        # Mengubah data menjadi angka
        input_data = {
            "gender": gender_mapping[gender],
            "age": age
        }

        for feature in features:
            if feature in ["gender", "age"]:
                continue

            value = data[feature]

            if value not in yes_no_mapping:
                return jsonify({
                    "error": f"Nilai {feature} harus Yes atau No"
                }), 400

            input_data[feature] = yes_no_mapping[value]

        # Menyesuaikan urutan fitur dengan model
        df_input = pd.DataFrame(
            [input_data],
            columns=features
        )

        # Melakukan prediksi Random Forest
        prediction = rf.predict(df_input)[0]
        probabilities = rf.predict_proba(df_input)[0]

        # Mengambil probabilitas setiap kelas
        probability_result = {
            str(label): round(float(probability) * 100, 2)
            for label, probability in zip(
                rf.classes_,
                probabilities
            )
        }

        result = "YES" if int(prediction) == 1 else "NO"

        return jsonify({
            "prediction": result,
            "probability": {
                "NO": probability_result.get("0", 0),
                "YES": probability_result.get("1", 0)
            }
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
