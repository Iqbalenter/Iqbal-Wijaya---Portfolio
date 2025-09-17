# Portfolio Website

A modern portfolio website built with React.js and Vite, showcasing projects and work experience with smooth animations and responsive design.

## 🌟 Features

- **Responsive Design** - Optimized for all screen sizes
- **Smooth Animations** - Using GSAP for engaging transitions
- **Smooth Scrolling** - Lenis implementation for seamless scroll experience
- **Single Page Application** - Fast navigation with React Router
- **Modern UI** - Combination of Tailwind CSS and Bootstrap
- **Preloader** - Attractive loading screen
- **Portfolio Showcase** - Gallery of projects and work experience
- **Contact Page** - Integrated contact form

## 🚀 Technologies

- **React 19.1.1** - JavaScript library for UI
- **Vite** - Build tool and development server
- **React Router DOM** - Routing for SPA
- **GSAP** - Professional animation library
- **Tailwind CSS** - Utility-first CSS framework
- **Bootstrap** - Component library
- **Lenis** - Smooth scrolling library
- **ESLint** - Code linting

## 📁 Project Structure

```
src/
├── components/
│   ├── Elements/        # Reusable components
│   │   ├── Image/
│   │   └── Modal/
│   ├── Fragments/       # Page content
│   │   ├── ContactContent/
│   │   ├── HomeContent/
│   │   ├── ProjectContent/
│   │   └── WorkContent/
│   └── Layouts/         # Layout components
│       ├── Footer.jsx
│       ├── Layout.jsx
│       ├── Navbar.jsx
│       └── Preloader.jsx
├── css/                 # Stylesheets
├── hooks/               # Custom React hooks
├── pages/               # Main pages
└── assets/              # Images and assets
```

## 🛠️ Installation

1. **Clone repository**

   ```bash
   git clone <repository-url>
   cd Portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Open browser** and navigate to `http://localhost:5173`

## 📋 Scripts

- `npm run dev` - Run development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Pages

- **Home** (`/`) - Main page with hero section, tech stack, and project preview
- **Work** (`/work`) - Work experience portfolio
- **Work Detail** (`/work/:id`) - Specific work experience details
- **Projects** (`/projects`) - Personal projects gallery
- **Project Detail** (`/projects/:id`) - Specific project details
- **Contact** (`/contact`) - Contact page

## 🎨 Main Components

### Layout Components

- **Layout** - Main template with navigation and footer
- **Navbar** - Responsive navigation bar
- **Footer** - Footer with contact information
- **Preloader** - Loading screen with animations

### Content Components

- **HomeContent** - Header, TechStack, Projects showcase
- **WorkContent** - Work experience portfolio
- **ProjectContent** - Projects gallery
- **ContactContent** - Contact form

### Custom Hooks

- **useResponsiveVisibleCount** - Hook for responsive item count
- **useSmoothScroll** - Hook for smooth scrolling behavior

## 🚀 Deployment

1. **Build for production**

   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting provider

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

⭐ **If this project helps you, don't forget to give it a star!**
