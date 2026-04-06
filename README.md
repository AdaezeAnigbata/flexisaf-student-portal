# FlexiSAF Student Fee Portal 🎓

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

A modern, high-performance web application designed to simplify the financial clearance process for university students. Built as a streamlined dashboard, it allows students to track their fee status, simulate secure payments, and instantly generate official PDF receipts.

## **[🔴 Live Demo](https://flexisaf-student-portal.netlify.app/)**

## 🔗 Submission Links

- **Presentation Slide (PDF):** [View PDF Presentation Here](./FlexiSAF%20Student%20Fee%20Portal.pdf)
- **Color Palette:** [View Coolors Palette](https://coolors.co/0284c7-f59e0b-f3f4f6-1e293b-10b981)

---

---

## 📸 Glimpse of the Dashboard

![Dashboard View](./screenshots/screenshot-01.png)

---

## ✨ Key Features

- **Financial Clearance Tracker:** A dynamic visual progress bar that calculates the percentage of total billed fees versus fees paid.
- **Smart Payment Simulator:** Handles complex fee logic, including partial installments (50% vs 100%) and categorizes payments by academic session and semester.
- **Instant PDF Receipts:** Built-in document generation that converts paid transactions into downloadable, nicely formatted PDF receipts.
- **Intelligent Overdue Engine:** Automatically flags pending fees that are older than 30 days as "Overdue" to alert the student.
- **Persistent Local State:** Uses browser `localStorage` to save your transaction history, ensuring data isn't lost on a page refresh.
- **Mobile-First Responsive UI:** Crafted with Tailwind CSS to ensure the dashboard is as beautiful and functional on a phone as it is on a desktop screen.

---

## 🛠️ Technical Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite (for rapid development and optimized production builds)
- **Styling:** Tailwind CSS (utility-first, highly customized design system)
- **State Management:** React Hooks (`useState`, `useEffect`) + Browser LocalStorage
- **PDF Generation:** `html2pdf.js`
- **Notifications:** `react-hot-toast`

---

## 📂 Project Structure

Here is a quick overview of how the codebase is organized:

````text
📦 flexisaf-student-portal
 ┣ 📂 src
 ┃ ┣ 📂 components
 ┃ ┃ ┣ 📜 NewPaymentForm.jsx
 ┃ ┃ ┣ 📜 PaymentModal.jsx
 ┃ ┃ ┣ 📜 PaymentReminder.jsx
 ┃ ┃ ┣ 📜 SummaryCards.jsx
 ┃ ┃ ┗ 📜 TransactionTable.jsx
 ┃ ┣ 📜 App.css
 ┃ ┣ 📜 App.jsx
 ┃ ┣ 📜 index.css
 ┃ ┗ 📜 main.jsx
 ┣ 📜 index.html
 ┣ 📜 package.json
 ┣ 📜 README.md
 ┗ 📜 FlexiSAF Student Fee Portal.pdf



## 🚀 Getting Started

If you'd like to run this project locally, follow these steps:

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/AdaezeAnigbata/flexisaf-student-portal.git

````

2. **Navigate to the project directory:**

```bash
cd flexisaf-student-portal
```

3. **Install dependencies:**

```bash
npm install
```

4. **Start the development server:**

```bash
npm run dev
```

## 🔐 Using the Demo Login

To ensure reviewers and recruiters can easily access the dashboard without needing backend database credentials, the application is secured with a Demo Login Gate.

You can enter any text into the Registration Number and Password fields to safely bypass the login screen and explore the dashboard.

## 🤝 Acknowledgment

Built as part of a frontend engineering challenge to demonstrate UI/UX product thinking, state management, and modern React development practices.

Developed by: Adaeze Anigbata | Frontend Developer
