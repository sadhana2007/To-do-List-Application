# ZenithTask // Premium Task Manager

ZenithTask is a visually stunning, highly interactive, and responsive single-page web application (SPA) designed to help users organize their daily activities efficiently. The application provides an elegant glassmorphic interface, instant local data persistence, search/filter/sorting capabilities, categorizations, priority tags, and a smooth Dark Mode.

It has been built with **zero external build steps or libraries** (other than standard web font and icon CDNs), meaning you can run it instantly by simply double-clicking `index.html`.

---

## 🌟 Key Features

- **Full Task CRUD**:
  - **Create**: Add new tasks via a beautiful modal form with built-in validation (e.g. required title and due dates).
  - **Read**: View tasks in a clean grid layout. Active items highlight priorities (Low, Medium, High) and categories (Work, Personal, Health, Shopping, Finance, Ideas).
  - **Update**: Edit title, details, category, priority, and due dates dynamically.
  - **Delete**: Remove tasks with smooth CSS transition effects.
- **Task Status Toggling**: Mark tasks completed/pending. Toggling complete triggers a beautiful Web Audio API sound chime.
- **Analytics Overview**: Top sidebar gauge tracks tasks done vs. pending in real-time.
- **Advanced Filtering**:
  - Filter by completion status (All, Pending, Completed).
  - Filter by custom categories (Work, Personal, etc.) with real-time badges indicating counts.
- **Search & Sort**:
  - Real-time keyword filter searching through task titles and description content.
  - Sort tasks dynamically: Newest First, Oldest First, Due Date (Soonest), or Priority Level.
- **Due Date Alerts**:
  - Automatically labels tasks as "Today", "Tomorrow", "Yesterday".
  - Overdue tasks glow with a red alert badge to notify the user.
- **Premium Design System**:
  - HSL-driven light and dark themes.
  - Smooth custom transitions and keyframe animations.
  - Full mobile responsiveness scaling seamlessly from 1440px desktop down to 360px smartphones.
- **Local Persistence**: Saves state to the browser's `LocalStorage` so data is preserved even after tab closings or page refreshes.

---

## 🛠️ Technology Stack

1. **HTML5**: Semantic elements (header, main, aside, section) for structure and SEO compatibility.
2. **CSS3**: Layouts designed using Flexbox and CSS Grid. Supports custom properties, scrollbars, media queries, and transition keyframes.
3. **Vanilla JavaScript (ES6)**: State management, filtering/sorting logic, Local Storage handling, and custom audio chime synthesizer using Web Audio API.
4. **Lucide Icons**: Loaded via CDN for clean outline iconography.
5. **Google Fonts**: Outfit & Plus Jakarta Sans fonts.

---

## 🚀 How to Run the Application

You can launch ZenithTask instantly:

1. **Direct Run**: Double-click [index.html](file:///d:/To%20do%20list/index.html) in your file manager to open it in any web browser.
2. **Static Web Server** (Optional for testing):
   If you have Node.js installed, open a command prompt inside the project folder and run:
   ```bash
   npx serve .
   ```
   Then navigate to the URL provided (typically `http://localhost:3000`).

---

## 📋 Evaluation Checklist

- [x] Create a clean and responsive user interface.
- [x] Add new tasks with validation.
- [x] Edit existing tasks.
- [x] Delete unwanted tasks.
- [x] Mark tasks as completed or pending.
- [x] Save all tasks using Local Storage so data persists after refreshing the page.
- [x] Display the total number of completed and pending tasks.
- [x] Implement search and filtering options.
- [x] **Bonus**: Add task categories.
- [x] **Bonus**: Add priority levels.
- [x] **Bonus**: Add due dates (with overdue warnings).
- [x] **Bonus**: Dark mode support (smooth transition).
- [x] **Bonus Extra**: Web Audio API completion chime sound effect.
