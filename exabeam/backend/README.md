# Exabeam SIEM - MongoDB Schema Reference

## Collection: `users`
```json
{
  "_id": "ObjectId",
  "username": "john.doe",
  "email": "john@company.com",
  "department": "Finance",
  "risk_score": 90,
  "status": "normal | flagged | blocked"
}
```

## Collection: `activity_logs`
```json
{
  "_id": "ObjectId",
  "user": "john.doe",
  "login_time": "2026-05-04 10:00",
  "location": "India",
  "ip": "192.168.1.104",
  "status": "normal | flagged"
}
```

## Collection: `alerts`
```json
{
  "_id": "ObjectId",
  "user": "john.doe",
  "issue": "Multiple login attempts",
  "ip": "192.168.1.104",
  "severity": "critical | high | medium | low",
  "status": "open | dismissed",
  "time": "10:42 AM"
}
```

## API Endpoints

| Method | Endpoint                        | Description                    |
|--------|---------------------------------|--------------------------------|
| GET    | /api/dashboard                  | Summary stats                  |
| GET    | /api/alerts?severity=critical   | Get all alerts (filterable)    |
| POST   | /api/alerts/id/dismiss          | Dismiss an alert               |
| GET    | /api/activity?user=john.doe     | Get activity logs              |
| GET    | /api/users                      | Get all users                  |
| POST   | /api/users/username/block       | Block a user                   |
| POST   | /api/detect                     | Run threat detection on login  |

## Threat Detection Rules
- login_attempts > 5  -> Critical (Brute Force)
- location in [Russia, China, North Korea, Iran] -> High
- user risk_score > 75 -> High
