# MediaPipe Pose Keypoint Backend System

## Overview

This project is a **full-stack backend system** that extracts human pose keypoints from images using **MediaPipe Pose**, stores **keypoints in SQL** and **images in MongoDB**, exposes **REST APIs for CRUD**, performs **daily automated backups using Cron**, and sends **email notifications with backups attached**.

This project is designed as an **internship-level, production-style backend system**.

---

## Tech Stack

* **Backend:** Node.js, Express
* **ML / Image Processing:** Python, MediaPipe
* **SQL Database:** PostgreSQL (can switch to MySQL)
* **NoSQL Database:** MongoDB
* **Cron Jobs:** node-cron
* **Zipping:** archiver
* **Email:** Nodemailer (SMTP) / SendGrid

---

## Features

* Extracts **33 pose keypoints** using MediaPipe Pose
* Stores keypoints as JSON in SQL database
* Stores original image in MongoDB
* Full **CRUD REST APIs**
* Daily automated **DB backup at 11:59 PM**
* Backup stored as ZIP (`yyyy-mm-dd-backup.zip`)
* Backup sent via email automatically

---

## Folder Structure

```
project-root/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── cron/
│   │   ├── models/
│   │   ├── db/
│   │   └── app.js
│   ├── backups/
│   └── package.json
│
├── python/
│   └── pose_extractor.py
│
├── sample_dumps/
│   ├── sample.sql
│   └── mongo_export.json
│
├── README.md
└── .env
```

---

## Environment Variables (.env)

```
PORT=5000
SQL_DB_URL=postgresql://user:password@localhost:5432/pose_db
MONGO_URI=mongodb://localhost:27017/pose_images
EMAIL=your_email@gmail.com
EMAIL_PASS=your_app_password
```

---

## API Endpoints

### 1. Extract Pose

**POST** `/extract-pose`

* Input: Image (multipart/form-data)
* Output: JSON keypoints

Response Example:

```json
{
  "message": "Pose extracted successfully",
  "totalKeypoints": 33,
  "keypoints": [
    {"x":0.45,"y":0.33,"z":-0.12,"visibility":0.99}
  ]
}
```

### 2. Get Pose by ID

**GET** `/pose/:id`

### 3. Update Pose

**PUT** `/pose/:id`

### 4. Delete Pose

**DELETE** `/pose/:id`

### 5. Get All Poses

**GET** `/poses`

---

## MediaPipe Python Script

* Uses **MediaPipe Pose**
* Extracts 33 body landmarks
* Outputs JSON to stdout
* Called directly from Node.js

---

## Cron Job Configuration

* Runs **daily at 11:59 PM**
* Dumps SQL + MongoDB data
* Creates ZIP backup

Cron Expression:

```
59 23 * * *
```

Backup Path:

```
/backups/yyyy-mm-dd-backup.zip
```

---

## Backup & Email Flow

1. Cron job triggers
2. SQL and MongoDB exported
3. Files zipped using `archiver`
4. Email sent with ZIP attached
5. Subject format:

```
Daily DB Backup - YYYY-MM-DD
```

---

## Sample Database Dumps

* `sample.sql` → SQL keypoints table
* `mongo_export.json` → MongoDB image data

Generated using:

```bash
pg_dump pose_db > sample.sql
mongoexport --db pose_images --collection images --out mongo_export.json
```

---

## Setup Instructions

### 1. Backend

```bash
cd backend
npm install
npm start
```

### 2. Python

```bash
pip install mediapipe opencv-python
python pose_extractor.py image.jpg
```

### 3. Databases

* Start PostgreSQL
* Start MongoDB

---

## Testing

* Use **Postman** for API testing
* Upload image to `/extract-pose`
* Verify DB entries
* Verify daily backup ZIP

---

## Screenshots (To Attach)

* Postman API response
* SQL table entries
* MongoDB image document
* Backup ZIP file
* Email with attachment

---

## Author

**Aman Prajapati**
B.Tech CSE | Full-Stack Backend Developer

---

## Final Notes

This project demonstrates:

* Backend engineering
* ML integration
* Database design
* Automation & scheduling
* Real-world system design
