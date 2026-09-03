from flask import Flask, jsonify, request, render_template

# ... (omitted for brevity, assume replacing right after imports)

from flask_cors import CORS
from datetime import datetime
import random
import uuid

app = Flask(__name__, static_url_path='', static_folder='static')
CORS(app)

# ─── Mock MongoDB Implementation ────────────────────────────────────────────────
# To make this easy to run without installing MongoDB locally, we use a mock
# class that behaves exactly like pymongo. If you install MongoDB later,
# simply uncomment the pymongo lines below!

# from pymongo import MongoClient
# client = MongoClient("mongodb://localhost:27017/")
# db = client["securenetra"]

class MockCollection:
    def __init__(self):
        self.data = []
    def insert_many(self, docs):
        for d in docs:
            if "_id" not in d: d["_id"] = str(uuid.uuid4())
            self.data.append(d)
    def insert_one(self, doc):
        if "_id" not in doc: doc["_id"] = str(uuid.uuid4())
        self.data.append(doc)
    def count_documents(self, query):
        return len([d for d in self.data if all(d.get(k) == v for k, v in query.items())])
    def find(self, query=None):
        query = query or {}
        class Cursor:
            def __init__(self, data): self.data = data
            def sort(self, key, direction): return self.data # mock sort
            def __iter__(self): return iter(self.data)
        return Cursor([d for d in self.data if all(d.get(k) == v for k, v in query.items())])
    def find_one(self, query):
        for d in self.data:
            if all(d.get(k) == v for k, v in query.items()): return d
        return None
    def update_one(self, query, update):
        doc = self.find_one(query)
        if doc and "$set" in update:
            doc.update(update["$set"])
    def aggregate(self, pipeline):
        if pipeline[0].get("$group", {}).get("avg"):
            if not self.data: return [{"avg": 0}]
            field = pipeline[0]["$group"]["avg"].replace("$", "")
            avg = sum(d.get(field, 0) for d in self.data) / len(self.data)
            return [{"avg": avg}]
        return []

users_col    = MockCollection()
logs_col     = MockCollection()
alerts_col   = MockCollection()
incidents_col= MockCollection()

# ─── Seed demo data if empty ──────────────────────────────────────────────────
def seed_data():
    if users_col.count_documents({}) == 0:
        users_col.insert_many([
            {"username": "admin",      "email": "admin@company.com",  "department": "IT Security",  "risk_score": 15, "status": "normal"},
            {"username": "john.doe",   "email": "john@company.com",   "department": "Finance",      "risk_score": 90, "status": "flagged"},
            {"username": "jane.smith", "email": "jane@company.com",   "department": "Marketing",    "risk_score": 40, "status": "normal"},
            {"username": "carol.w",    "email": "carol@company.com",  "department": "Engineering",  "risk_score": 78, "status": "flagged"},
            {"username": "bob.t",      "email": "bob@company.com",    "department": "HR",           "risk_score": 65, "status": "normal"},
        ])

    if logs_col.count_documents({}) == 0:
        logs_col.insert_many([
            {"user": "admin",      "login_time": "2026-05-04 08:30", "location": "India",  "ip": "10.0.0.12",     "status": "normal"},
            {"user": "jane.smith", "login_time": "2026-05-04 09:10", "location": "UK",     "ip": "10.0.0.52",     "status": "normal"},
            {"user": "bob.t",      "login_time": "2026-05-04 09:45", "location": "USA",    "ip": "10.0.0.77",     "status": "normal"},
            {"user": "carol.w",    "login_time": "2026-05-04 23:45", "location": "China",  "ip": "192.168.1.200", "status": "flagged"},
            {"user": "john.doe",   "login_time": "2026-05-04 02:13", "location": "Russia", "ip": "192.168.1.104", "status": "flagged"},
        ])

    if alerts_col.count_documents({}) == 0:
        alerts_col.insert_many([
            {"user": "john.doe",  "issue": "Multiple login attempts",         "ip": "192.168.1.104", "severity": "critical", "status": "open", "time": "10:42 AM"},
            {"user": "carol.w",   "issue": "Data exfiltration attempt",       "ip": "192.168.1.200", "severity": "critical", "status": "open", "time": "07:20 AM"},
            {"user": "system",    "issue": "Malware signature detected",      "ip": "172.16.0.8",    "severity": "critical", "status": "open", "time": "09:05 AM"},
            {"user": "bob.t",     "issue": "Privilege escalation detected",   "ip": "10.0.0.77",     "severity": "high",     "status": "open", "time": "08:30 AM"},
            {"user": "jane.smith","issue": "Login from unusual location",     "ip": "10.0.0.52",     "severity": "medium",   "status": "open", "time": "06:10 AM"},
        ])

seed_data()

# ─── Helper ────────────────────────────────────────────────────────────────────
def to_json(docs):
    """Convert MongoDB documents to JSON-safe list."""
    result = []
    for doc in docs:
        doc["_id"] = str(doc["_id"])
        result.append(doc)
    return result

# ─── Page Routes ──────────────────────────────────────────────────────────────
@app.route("/")
@app.route("/index.html")
def home():
    return render_template("index.html")

@app.route("/<page>.html")
def render_page(page):
    return render_template(f"{page}.html")

# ─── API Routes ───────────────────────────────────────────────────────────────


# Dashboard summary stats
@app.route("/api/dashboard")
def dashboard():
    total_users     = users_col.count_documents({})
    active_sessions = random.randint(40, 55)   # Simulated live count
    threat_alerts   = alerts_col.count_documents({"status": "open"})
    flagged_users   = users_col.count_documents({"status": "flagged"})
    avg_risk        = users_col.aggregate([{"$group": {"_id": None, "avg": "$risk_score"}}])
    avg_risk_score  = round(list(avg_risk)[0]["avg"], 1)

    risk_level = "Low"
    if avg_risk_score > 70: risk_level = "Critical"
    elif avg_risk_score > 50: risk_level = "High"
    elif avg_risk_score > 30: risk_level = "Medium"

    return jsonify({
        "total_users":     total_users,
        "active_sessions": active_sessions,
        "threat_alerts":   threat_alerts,
        "flagged_users":   flagged_users,
        "risk_level":      risk_level,
        "avg_risk_score":  avg_risk_score
    })


# All alerts
@app.route("/api/alerts")
def get_alerts():
    severity = request.args.get("severity")
    query = {"status": "open"}
    if severity:
        query["severity"] = severity
    return jsonify(to_json(list(alerts_col.find(query))))


# Dismiss an alert
@app.route("/api/alerts/<alert_id>/dismiss", methods=["POST"])
def dismiss_alert(alert_id):
    alerts_col.update_one({"_id": alert_id}, {"$set": {"status": "dismissed"}})
    return jsonify({"message": "Alert dismissed"})


# All user activity logs
@app.route("/api/activity")
def get_activity():
    user = request.args.get("user")
    query = {}
    if user:
        query["user"] = user
    return jsonify(to_json(list(logs_col.find(query).sort("login_time", -1))))


# All users
@app.route("/api/users")
def get_users():
    return jsonify(to_json(list(users_col.find({}))))


# Block a user
@app.route("/api/users/<username>/block", methods=["POST"])
def block_user(username):
    users_col.update_one({"username": username}, {"$set": {"status": "blocked"}})
    return jsonify({"message": f"{username} has been blocked"})


# ─── Threat Detection Logic ───────────────────────────────────────────────────
@app.route("/api/detect", methods=["POST"])
def detect_threat():
    """
    Receives a login event and applies simple anomaly detection rules.
    POST body: { "user": "...", "ip": "...", "location": "...", "login_attempts": N }
    """
    data = request.get_json()
    user           = data.get("user", "unknown")
    ip             = data.get("ip", "0.0.0.0")
    location       = data.get("location", "Unknown")
    login_attempts = int(data.get("login_attempts", 1))

    threat_detected = False
    alert_message   = None
    severity        = "low"

    # Rule 1: Brute force
    if login_attempts > 5:
        threat_detected = True
        alert_message   = f"Possible brute force attack — {login_attempts} failed logins"
        severity        = "critical"

    # Rule 2: Unusual country
    suspicious_countries = ["Russia", "China", "North Korea", "Iran"]
    if location in suspicious_countries:
        threat_detected = True
        alert_message   = f"Login from suspicious location: {location}"
        severity        = "high" if severity != "critical" else severity

    # Rule 3: High-risk user
    user_doc = users_col.find_one({"username": user})
    if user_doc and user_doc.get("risk_score", 0) > 75:
        threat_detected = True
        alert_message   = alert_message or f"High-risk user activity detected"
        severity        = "high" if severity not in ("critical",) else severity

    if threat_detected:
        new_alert = {
            "user":     user,
            "issue":    alert_message,
            "ip":       ip,
            "severity": severity,
            "status":   "open",
            "time":     datetime.now().strftime("%I:%M %p")
        }
        alerts_col.insert_one(new_alert)
        return jsonify({"threat_detected": True, "alert": alert_message, "severity": severity})

    # Log normal activity
    logs_col.insert_one({
        "user":       user,
        "login_time": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "location":   location,
        "ip":         ip,
        "status":     "normal"
    })
    return jsonify({"threat_detected": False, "message": "Login recorded as normal activity"})


if __name__ == "__main__":
    print("SecureNetra SIEM Backend running on http://localhost:5000")
    app.run(debug=True, port=5000)
