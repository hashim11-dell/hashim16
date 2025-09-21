export default function Contact() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-6">
      <h1 className="text-3xl font-bold text-purple-600 mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-6">
        Feel free to reach us through the form below.
      </p>
      <form className="w-full max-w-md bg-white shadow-md rounded-xl p-6">
        <input
          type="text"
          placeholder="hashim ali"
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        />
        <input
          type="email"
          placeholder="hashimaofficicial981@gmail.com"
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        />
        <textarea
          placeholder="ai devolper"
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-purple-600 text-white font-semibold py-2 rounded-lg hover:bg-purple-700"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}
