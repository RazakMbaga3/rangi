export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white/90 backdrop-blur-md shadow-sm mt-8">
      <div className="w-full px-4 py-4 text-center text-sm text-gray-500">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-2">
          <span className="flex items-center gap-2">
            <a
              href="mailto:geminidesignztz@gmail.com"
              className="text-primary font-medium"
            >
              geminidesignztz@gmail.com
            </a>
          </span>
          <span className="flex items-center gap-2">
            <a href="tel:0672050776" className="text-primary font-medium">
              0672050776
            </a>{" "}
            |{" "}
            <a href="tel:0776346936" className="text-primary font-medium">
              0776346936
            </a>
          </span>
          <span className="flex items-center gap-2">
            Ubungo Maji, Dar Es Salaam
          </span>
        </div>
        <div className="flex gap-4 justify-center mb-2">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80"
          >
            Instagram
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80"
          >
            LinkedIn
          </a>
          <a
            href="https://behance.net"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80"
          >
            Behance
          </a>
        </div>
        <span>
          © {new Date().getFullYear()} Rangi. Crafted with passion in
          Tanzania.
        </span>
      </div>
    </footer>
  );
}
