# 🔗 Trimrr - URL Shortener with Analytics

Transform long, ugly URLs into clean, trackable links. Get real-time analytics and boost your click-through rates with Trimrr.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/node.js-v18+-green.svg)
![React](https://img.shields.io/badge/react-v18-blue.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.x-blue.svg)

## ✨ Features

- **🎯 URL Shortening** - Convert long URLs into short, memorable links
- **📊 Real-time Analytics** - Track clicks, geographic locations, and device types
- **🛡️ Secure Authentication** - User account management with Supabase
- **📱 Device Tracking** - See which devices are accessing your links
- **🌍 Geo-location Analytics** - Understand where your traffic comes from
- **🎨 Beautiful UI** - Modern, responsive design with dark theme
- **⚡ Fast & Reliable** - Built with React + TypeScript + Vite
- **📈 Dashboard** - Comprehensive analytics dashboard for your links

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Bun or npm/yarn
- Supabase account (free tier available)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/vishvesh28/cozy-url-hub.git
cd cozy-url-hub
```

2. **Install dependencies**

```bash
bun install
# or
npm install
```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Start development server**

```bash
bun run dev
# or
npm run dev
```

5. **Open in browser**
   Navigate to `http://localhost:5173`

## 📦 Build & Deploy

### Build for production

```bash
bun run build
# or
npm run build
```

### Preview production build

```bash
bun run preview
# or
npm run preview
```

## 🧪 Testing

Run the test suite:

```bash
bun run test
# or
npm run test
```

Run tests in watch mode:

```bash
bun run test:watch
# or
npm run test:watch
```

## 📝 Linting

Check code quality:

```bash
npm run lint
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   ├── ui/             # UI library components (shadcn/ui)
│   └── *.tsx           # Feature components
├── pages/              # Page components for routing
├── hooks/              # Custom React hooks
├── context/            # React Context for state management
├── lib/                # Utility functions and API calls
├── integrations/       # External service integrations
│   └── supabase/       # Supabase client & types
└── layouts/            # Layout components
```

## 🔧 Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **CSS Framework**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Backend & Auth**: Supabase
- **State Management**: React Context + Custom Hooks
- **Form Validation**: React Hook Form
- **Testing**: Vitest
- **Linting**: ESLint
- **Package Manager**: Bun/npm

## 🗄️ Database Schema

The project uses Supabase PostgreSQL with the following main tables:

- `users` - User accounts and authentication
- `urls` - Shortened URL records
- `clicks` - Click tracking and analytics

## 📊 Features Explained

### Dashboard

View all your shortened URLs with click statistics at a glance.

### URL Creation

Create new short links with optional custom slugs and expiration dates.

### Analytics

- Total clicks per link
- Click timeline graph
- Geographic distribution
- Device type breakdown
- Browser information

### My URLs

Manage all your created links with options to edit, delete, or view detailed analytics.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Bug Reports & Feature Requests

Found a bug? Have a feature idea? Please open an [issue](https://github.com/vishvesh28/cozy-url-hub/issues) on GitHub.

## 📞 Support

For support, email or open an issue on GitHub. We're here to help!

## 🎉 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) - Beautiful React components
- [Supabase](https://supabase.com/) - Open source Firebase alternative
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Vite](https://vitejs.dev/) - Next generation frontend tooling

---

Made with ❤️ by [vishvesh28](https://github.com/vishvesh28)
