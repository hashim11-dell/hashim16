export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-700 mb-6">
        This is the Home Page built with Next.js 15 and Tailwind CSS.
      </p>
      <img
        src="/pic2.jpg"
        alt="Sample"
        className="w-64 h-64 object-cover rounded-xl shadow-lg"
      />
    </main>
  );
}
