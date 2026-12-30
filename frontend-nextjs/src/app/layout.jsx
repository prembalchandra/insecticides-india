import { Rajdhani } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getGlobalSettings } from '@/lib/strapi';
import './globals.css';

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

export const revalidate = 60;

export async function generateMetadata() {
  const settings = await getGlobalSettings();
  return {
    title:
      settings?.defaultSeo?.metaTitle ||
      'Insecticides (India) Limited — Protecting Crops, Empowering Farmers',
    description:
      settings?.defaultSeo?.metaDescription ||
      'Science-backed crop protection solutions under the trusted Tractor Brand.',
  };
}

export default async function RootLayout({ children }) {
  const settings = await getGlobalSettings();

  return (
    <html lang="en" className={rajdhani.variable}>
      <body>
        <Header settings={settings} />
        <main className="page-main">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
