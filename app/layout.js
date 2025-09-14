import { Space_Grotesk } from 'next/font/google';
import "./globals.css";
import Navbar from './components/Navbar.jsx';

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'Rangi | Creative Design Studio',
  description: 'Creative agency crafting exceptional digital experiences that transform brands and captivate audiences.',
  keywords: 'design studio, branding, web design, graphic design, Tanzania',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={spaceGrotesk.className}>
      <body className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
        <Navbar />
        {/* Add pt-16 to account for fixed navbar */}
        <main className="pt-16 min-h-[calc(100vh-4rem)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
