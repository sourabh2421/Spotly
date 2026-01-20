# 🌍 Spotly — Smart Nearby Places Discovery Web App

Spotly is a full-stack, location-based web application that helps users discover nearby places based on mood, distance, and preferences. It uses **OpenStreetMap** data and real-time user location to provide accurate, meaningful place recommendations through a modern UI.

This project demonstrates real-world frontend–backend integration, geolocation handling, map rendering, filtering logic, and clean UI/UX design.

---

## 🚀 Features

• Real-time user location detection  
• Mood-based place discovery (Work, Date, Quick Bite, Budget)  
• Distance-based nearby recommendations  
• Rating and distance filters  
• Open-now filtering  
• Interactive map using OpenStreetMap + Leaflet  
• Backend API proxy for Overpass API  
• Filters out unknown / unnamed places  
• Displays proper formatted addresses  
• Responsive and modern UI  
• Clean separation of frontend and backend  

---

## 🛠️ Tech Stack

### Frontend
- React
- Tailwind CSS
- Leaflet
- OpenStreetMap

### Backend
- Node.js
- Express.js
- Overpass API
- CORS

---

## 📁 Project Structure

Spotly  
├── backend  
│   ├── index.js  
│   ├── routes  
│   ├── package.json  
│  
├── frontend  
│   ├── src  
│   ├── public  
│   ├── index.html  
│   ├── package.json  
│  
└── README.md  

---

## ⚙️ How to Run Spotly Locally

Follow **all steps in order**.

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/spotly.git
cd spotly

2️⃣ Backend Setup (REQUIRED)
Navigate to backend folder:

cd Spotly
cd  server
npm install 
npm run dev 

⚠️ Make sure backend is running before starting frontend.


3️⃣ Frontend Setup (REQUIRED):

cd Spotly 
npm install
npm run dev 
  
