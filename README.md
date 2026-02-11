# MERN File Sharing App

A full-stack file sharing web application built using the MERN stack. Users can upload files and instantly generate a shareable download link.

---

## 🚀 Features

* Upload any type of file
* Generate secure download link
* Copy link to clipboard
* Download files from shared URL
* MongoDB stores file metadata
* Local storage for uploaded files

---

## 🛠 Tech Stack

**Frontend**

* React
* CSS 

**Backend**

* Node.js
* Express.js
* MongoDB (Mongoose)
* Multer (File Upload)



## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/your-username/mern-file-sharing-app.git
cd mern-file-sharing-app
```

---

### 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file inside backend:

```
MONGO_URI=mongodb://127.0.0.1:27017/fileSharing
BASE_URL=http://localhost:5000
```

Start backend:

```
npm start
```

---

### 3. Frontend Setup

Open a new terminal:

```
cd frontend
npm install
npm run dev
```

Open browser:

```
http://localhost:5173
```

---

## 📌 How It Works

1. User uploads a file from frontend
2. Backend stores the file in **fileFolder**
3. File information is saved in **MongoDB**
4. A download link is generated and shared

---

## 🔒 Note

* `fileFolder` is used for local file storage and is ignored in Git.
* Make sure MongoDB is running locally before starting the backend.

---
