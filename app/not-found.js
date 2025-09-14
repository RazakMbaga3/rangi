export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gray-50">
      <h1 className="text-4xl font-bold text-header mb-4">404 - Page Not Found</h1>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        Sorry, the page you’re looking for doesn’t exist or has been moved.
        <br />
        Let’s get you back to something inspiring.
      </p>
      <a
        href="/"
        className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary-dark transition-colors"
      >
        Return Home
      </a>
    </div>
  );
}
