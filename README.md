# ACM-W Website

A modern, responsive website for ACM-W built with React, Vite, and Tailwind CSS.

## Features

- ✨ Modern UI with smooth animations
- 📱 Fully responsive design
- 📧 Working contact form with EmailJS integration
- 🚀 Fast performance with Vite
- 🎨 Beautiful gradients and effects
- 📊 Gallery with optimized images

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/DevSudhanshuRanjan/acm-w-website.git
   cd acm-w-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Contact Form (Optional)**
   - Copy `.env.example` to `.env.local`
   - Follow the setup guide in `CONTACT_FORM_SETUP.md`
   - Update your EmailJS credentials

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Contact Form Setup

The contact form is ready to work with any hosting provider including **Hostinger**. It uses EmailJS for sending emails without requiring a backend server.

📖 **Complete setup guide**: See `CONTACT_FORM_SETUP.md` for detailed instructions.

### Quick Setup Summary:
1. Create free EmailJS account
2. Configure Gmail service
3. Create email template
4. Update `src/config/emailConfig.js` with your credentials
5. Test the form

## Tech Stack

- **Frontend**: React 19, Vite 7
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion, GSAP
- **3D**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Email**: EmailJS
- **Routing**: React Router DOM

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── contact/        # Contact form components
│   ├── home/           # Home page sections
│   ├── gallery/        # Gallery components
│   └── team/           # Team page components
├── pages/              # Main page components
├── config/             # Configuration files
├── utils/              # Utility functions
├── data/               # Static data
└── assets/             # Images and static assets
```

## Deployment

This website works with any hosting provider:

- **Netlify**: Automatic deployment from GitHub
- **Vercel**: Zero-config deployment
- **Hostinger**: Upload `dist` folder after building
- **GitHub Pages**: Static site hosting

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production  
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

---

**Original Vite + React Template Info:**

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
