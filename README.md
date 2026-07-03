#  FinTrack Pro – Personal Finance Tracker

FinTrack Pro is a modern, lightweight, and responsive **Personal Finance Tracker** built using clean HTML5, CSS3, and modern JavaScript (ES6+). It helps users track and manage their daily income and expenses with an interactive interface, completely running in the browser using the **Local Storage API** for data persistence.

---

##  Key Features

* **Real-Time Dashboard Summary:** Instantly monitor your Live Balance, Total Income, and Total Expense summary metrics.
* **Interactive Cash Flow Visualization:** A dynamic, CSS-driven visual breakdown that shows income versus expenses in real-time.
* **Transaction Management:** Add new income and expense entries, filter logs instantly (All, Income, Expense), or delete individual records.
* **Multi-Currency Support:** Dynamically switches and converts balances across **USD ($), EUR (€), GBP (£), INR (₹), and JPY (¥)**.
* **Personalized Settings Menu:** Custom modal to update your profile name and preferred currency on the fly.
* **Dark Mode Preference:** Built-in dark mode toggle that saves user preferences across sessions.
* **One-Click Reset Data:** Dedicated danger zone button to completely clear out local storage and reset all data instantly.

---

## Tech Stack

* **HTML5** – Semantic element structure and layouts.
* **CSS3** – Custom variables for seamless theme toggling, custom scrollbars, and grid/flexbox responsiveness.
* **JavaScript (ES6+)** – Modern logic array methods (`.filter()`, `.forEach()`), arrow functions, state tracking, and local configuration.
* **Local Storage API** – Complete data persistence without requiring any backend, database, or user authentication.

---

##  Project Structure

```text
fintrack-pro/
│







├── index.html     # Application structure, modals, and layout containers
├── style.css      # Core styles, dynamic color tokens, and layout handling
└── app.js         # Reactive state logic, math conversion matrices, and lifecycle
