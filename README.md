# 🔗 URL Shortener

---

## 🙏 Acknowledgements

This project was built as a learning project using resources from:

- YouTube tutorials for learning concepts and implementation techniques.
- ChatGPT (OpenAI) for guidance, debugging, code explanations, and documentation assistance.
- The Next.js and MongoDB official documentation.

Special thanks to the creators and open-source community for providing valuable learning resources.


A full-stack URL Shortener built with **Next.js**, **MongoDB**, and the **App Router**. This application allows users to create shortened links, define custom aliases, track link visits, and seamlessly redirect users to the original destination URL.

---

## 🚀 Features

- 🔗 Generate shortened URLs instantly
- ✍️ Create custom short URLs (e.g., `/ARKCodes`)
- 🚀 Fast redirection to original URLs
- 📊 Track link visits and analytics
- 💾 Store URL mappings in MongoDB
- ⚡ Built using Next.js App Router
- 🎨 Modern UI
- 🔍 Prevent duplicate short URL aliases
- 📈 Real-time click tracking

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- React
- CSS

### Backend
- Next.js API Routes
- Server Components

### Database
- MongoDB

### Deployment
- Vercel (Recommended)

---

## 📂 Project Structure

```bash
.
├── app
│   ├── [ShortURL]
│   │   └── page.js
│   │
│   ├── about
│   │   └── page.js
│   │
│   ├── api
│   │   ├── generate
│   │   │   └── route.js
│   │   │
│   │   └── tracker
│   │       └── route.js
│   │
│   ├── contact
│   │   └── page.js
│   │
│   ├── shorten
│   │   └── page.js
│   │
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components
│   ├── Navbar.js
│   └── Tracker.js
│
├── lib
│   └── mongodb.js
│
├── public
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vector.jpg
│   ├── vercel.svg
│   └── window.svg
│
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/url-shortener.git
```

### Navigate to Project Directory

```bash
cd url-shortener
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open your browser and visit:

```bash
http://localhost:3000
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Example:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/urlshortener
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

---

## 📖 How It Works

### Example 1: Custom Short URL

Input:

```text
Original URL: https://google.com
Custom Alias: Google
```

Generated Result:

```text
https://yourdomain.com/Google
```

### Example 2: Auto Generated URL

Input:

```text
Original URL: https://google.com
```


### Flow

1. User enters a URL.
2. Optionally provides a custom alias.
3. URL data is stored in MongoDB.
4. A short URL is generated.
5. When users visit the short URL:
   - The tracker records the visit.
   - The user is redirected to the original URL.

---

## 📡 API Endpoints

### Generate Short URL

```http
POST /api/generate
```

Creates a new short URL and stores it in MongoDB.

### Track URL Visits

```http
POST /api/tracker
```

Records click activity for analytics and tracking.

---

## 🗄️ Database Schema

Each URL document stores:

```json
{
  "url": "https://google.com",
  "shorturl": "Akki",
  "clicks": 0,
  "createdAt": "2026-07-13T00:00:00Z"
}
```

---

## 📊 Tracking Features

The tracker records:

- Total Clicks
- URL Visits
- Usage Statistics
- Analytics Data

---

## 🎯 Future Enhancements

- 📱 QR Code Generation
- 👤 User Authentication
- 📈 Analytics Dashboard
- 🌍 Geo-location Tracking
- 💻 Device & Browser Analytics
- ⏰ Link Expiration
- 🔒 Password-Protected URLs
- 📂 User URL Management Panel


---

## ⭐ Support

If you like this project, please consider giving it a **Star ⭐** on GitHub.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ using Next.js and MongoDB.
