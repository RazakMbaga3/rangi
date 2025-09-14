import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 w-full px-4 py-8 sm:py-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}
