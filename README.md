# Learnly — Online Learning Platform

A full-featured online course platform built with **Angular 21** and **Tailwind CSS**, backed by a MockAPI REST backend.

---

## 🚀 Live Demo

> Deploy link will appear here after deployment

---

## ✨ Features

- 🏠 **Home** — Hero section with platform intro and highlights
- 📚 **Courses** — Browse, filter by category, register for courses
- 🔍 **Course Details** — Full info page for each course with pricing and discount
- ➕ **Add Course** — Admin form to add a new course
- ✏️ **Edit Course** — Pre-filled form to update an existing course
- 🗑️ **Delete Course** — Delete with confirmation modal
- 🔐 **Auth Guard** — Login required to access courses and admin pages
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Technology      | Purpose               |
| --------------- | --------------------- |
| Angular 21      | Frontend framework    |
| TypeScript      | Language              |
| Tailwind CSS v4 | Styling               |
| RxJS            | Async & HTTP handling |
| MockAPI         | REST API backend      |
| Netlify         | Deployment            |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── app-layout/        # Shared navbar + footer wrapper
│   │   ├── home/              # Landing page
│   │   ├── courses/           # Course cards grid
│   │   ├── course-details/    # Single course detail page
│   │   ├── insert-course/     # Add / Edit course form
│   │   ├── order/             # Courses page with filter
│   │   ├── navbar/            # Navigation bar
│   │   ├── footer/            # Footer
│   │   ├── login/             # Login page
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   └── not-found/         # 404 page
│   ├── services/
│   │   ├── courses.service.ts     # CRUD for courses
│   │   ├── categories.service.ts  # Fetch categories
│   │   └── auth.service.ts        # Login / logout / token
│   ├── guards/
│   │   └── auth.guard.ts      # Protects private routes
│   ├── models/
│   │   ├── course.model.ts
│   │   ├── category.model.ts
│   │   └── student.model.ts
│   ├── pipes/
│   │   └── discount-pipe.ts   # Applies % discount to price
│   ├── directives/
│   │   └── disable-after-click.ts
│   ├── app.routes.ts
│   └── app.config.ts
└── environments/
    ├── environment.ts
    └── environment.development.ts
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js 18+
- npm 10+
- Angular CLI 21

```bash
npm install -g @angular/cli
```

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME

# Install dependencies
npm install

# Start the dev server
ng serve
```

Open `http://localhost:4200` in your browser.

---

## 🏗️ Build for Production

```bash
ng build
```

Output goes to `dist/student-app/browser/`.

---

## 🌐 Deployment (Netlify)

This project is configured for Netlify with SPA redirect support.

### Deploy via Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Deploy via Netlify Dashboard

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Connect your GitHub repo
4. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist/student-app/browser`
5. Click **Deploy site**

The `netlify.toml` and `public/_redirects` files are already configured so Angular routing works correctly on Netlify.

---

## 🔐 Authentication

Login is required to access the Courses, Course Details, Add Course, and Edit Course pages.

Use any credentials on the login page — the app stores a token in `localStorage` to maintain the session across page refreshes.

---

## 🌍 API

Data is served from [MockAPI](https://mockapi.io).

| Endpoint       | Method | Description        |
| -------------- | ------ | ------------------ |
| `/courses`     | GET    | Get all courses    |
| `/courses/:id` | GET    | Get course by ID   |
| `/courses`     | POST   | Add new course     |
| `/courses/:id` | PUT    | Update course      |
| `/courses/:id` | DELETE | Delete course      |
| `/categories`  | GET    | Get all categories |

> **Note:** MockAPI does not support `PATCH` — the app uses `PUT` for updates.

---

## 📖 Theory Notes

### 1. SPA vs MPA

|            | SPA                       | MPA                    |
| ---------- | ------------------------- | ---------------------- |
| Full name  | Single Page Application   | Multi Page Application |
| HTML pages | One `index.html`          | One page per route     |
| Navigation | Component swap, no reload | Full browser reload    |
| Example    | Angular, React            | Traditional websites   |

Angular is a SPA — only one `index.html` exists and Angular dynamically swaps components without reloading the page.

---

### 2. MVC vs MVVM

|           | MVC                   | MVVM                      |
| --------- | --------------------- | ------------------------- |
| Full name | Model View Controller | Model View ViewModel      |
| Used in   | Laravel, Rails        | Angular                   |
| Bridge    | Controller            | ViewModel (component .ts) |

Angular follows **MVVM**:

- **Model** → data interfaces (`ICourse`, `ICategory`)
- **View** → `.html` templates
- **ViewModel** → `.ts` component class

---

### 3. Component Files

| File       | Purpose                                |
| ---------- | -------------------------------------- |
| `.ts`      | Component logic, data, lifecycle hooks |
| `.html`    | Template — what the user sees          |
| `.css`     | Component-scoped styles                |
| `.spec.ts` | Unit tests                             |

---

### 4. Interpolation

Displays component data in the template using `{{ }}`:

```html
<h1>{{ course.title }}</h1>
<p>Price: {{ course.price | currency }}</p>
```

---

## 📄 License

MoSalem149
