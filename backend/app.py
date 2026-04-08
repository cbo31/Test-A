from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import datetime
import random

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://user:userpassword@db:3306/bandwidth_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

class BandwidthData(db.Model):
    __tablename__ = "bandwidth_data"
    id = db.Column(db.Integer, primary_key=True)
    value = db.Column(db.Integer, nullable=False)

    def __repr__(self):
        return f'<Bandwidth {self.value}/>'

@app.route("/time")
def get_time():
    return jsonify({
        "time": str(datetime.datetime.now())
    })

@app.route("/bandwidth")
def get_bandwidth():
    data = [random.randint(10,100) for _ in range(10)]
    return jsonify(data)

# @app.route("/bandwidth")
# def get_bandwidth():
#     data = BandwidthData.query.all()
#     return jsonify([{"id":d.id, "value": d.value} for d in data])

# Test value for Bandwidth
@app.route("/init_bandwidth")
def init_bandwidth():
    import random
    for _ in range(10):
        db.session.add(BandwidthData(value=random.randint(10, 100)))
    db.session.commit()
    return "OK"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
