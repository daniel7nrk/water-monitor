# 💧 Community Water Source Monitor

A real-time dashboard for communities to monitor the status of local water sources. This application allows users to check if water points (boreholes, taps, rivers) are working, broken, or seasonal, and provides a way for community members to report active status updates.

![Water Source Monitor Screen](screenshot.webp)

## 🚀 Features

- **Live Dashboard**: Real-time summary of water source availability.
- **Status Tracking**: Visual indicators for `Working`, `Broken`, and `Seasonal` sources.
- **Dynamic Filtering**: Quickly filter sources by status (All, Working Only, Needs Repair).
- **Persistent Storage**: Data is saved in a local `sources.json` file via a Node.js backend.
- **Responsive Design**: Clean, modern interface that works across devices.

## 🛠️ Technology Stack

- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphism & Flexbox), JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Storage**: JSON file-based database

## 📦 Installation & Setup

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Install Dependencies
Clone the repository and run:
```bash
npm install
```

### 3. Start the Server
Run the following command to start the backend:
```bash
node server.js
```
*Note: If you have PowerShell execution policy issues, avoid using `npm start` and run `node server.js` directly.*

### 4. Open the App
Navigate to `http://localhost:3000` in your web browser.

## 📂 Project Structure

- `server.js`: Express server handling API requests and file storage.
- `sources.json`: The database storing water source records.
- `index.html`: The main dashboard structure.
- `style.css`: Modern UI styling with smooth transitions.
- `script.js`: Frontend logic for fetching data, filtering, and reporting status.

## 📝 API Endpoints

- `GET /api/sources`: Retrieves the list of all water sources.
- `PUT /api/sources/:id`: Updates the status and "last reported" date for a specific source.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
