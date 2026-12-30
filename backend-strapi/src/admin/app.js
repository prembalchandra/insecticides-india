import logo from './extensions/logo.svg';

/**
 * Custom Strapi 5 Admin Panel branding for Insecticides (India) Limited.
 * Applies the company orange, leaf green, and forest green palette and removes
 * default promotional banners for a clean editorial workspace.
 */
const config = {
  auth: {
    logo,
  },
  head: {
    favicon: logo,
    title: 'Insecticides India — CMS',
  },
  menu: {
    logo,
  },
  locales: ['en'],
  tutorials: false,
  notifications: {
    releases: false,
  },
  translations: {
    en: {
      'Auth.form.welcome.title': 'Insecticides (India) CMS',
      'Auth.form.welcome.subtitle': 'Manage pages, products, crop solutions, media & leadership.',
      'app.components.LeftMenu.navbrand.title': 'Insecticides India',
      'app.components.LeftMenu.navbrand.workplace': 'Website Studio',
      'HomePage.header.title': 'Welcome to Insecticides (India) Studio',
      'HomePage.header.subtitle': 'Edit any page section, product, blog, banner, or director portrait live.',
    },
  },
  theme: {
    light: {
      colors: {
        primary100: '#fff2e6',
        primary200: '#ffd8b3',
        primary500: '#f48220',
        primary600: '#df6d0e',
        primary700: '#bf5906',
        buttonPrimary500: '#74b72e',
        buttonPrimary600: '#5f9922',
        secondary100: '#eef6e5',
        secondary200: '#d7ebc0',
        secondary500: '#74b72e',
        secondary600: '#5f9922',
        secondary700: '#007a37',
        success100: '#e9f6ee',
        success200: '#c3e7d1',
        success500: '#007a37',
        success600: '#00632c',
        success700: '#004e23',
        neutral0: '#ffffff',
        neutral100: '#f7f8f5',
        neutral150: '#eef1eb',
        neutral200: '#e2e7de',
        neutral600: '#58615b',
        neutral700: '#353d38',
        neutral800: '#1f2622',
        neutral900: '#141a16',
        danger700: '#c93b2b',
      },
    },
  },
};

export default {
  config,
  bootstrap() {
    if (typeof document === 'undefined') return;

    // Load Rajdhani Google Font inside Strapi Admin
    if (!document.getElementById('strapi-font-rajdhani')) {
      const link = document.createElement('link');
      link.id = 'strapi-font-rajdhani';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    // Apply Rajdhani across all Strapi Admin typography & form controls
    if (!document.getElementById('strapi-font-rajdhani-style')) {
      const style = document.createElement('style');
      style.id = 'strapi-font-rajdhani-style';
      style.textContent = `
        html, body, #strapi, button, input, select, textarea,
        h1, h2, h3, h4, h5, h6, p, span, a, label, th, td, li {
          font-family: 'Rajdhani', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
        }
        body {
          letter-spacing: 0.01em;
        }
      `;
      document.head.appendChild(style);
    }
  },
};
