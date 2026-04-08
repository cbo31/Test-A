from flask import Flask, jsonify
from flask_cors import CORS
import datetime
import random

app = Flask(__name__)
CORS(app)

@app.route("/time")
def get_time():
    return jsonify({
        "time": str(datetime.datetime.now())
    })

@app.route("/bandwidth")
def get_bandwidth():
    data= [random.randint(10, 100) for _ in range(10)]
    return jsonify(data)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
