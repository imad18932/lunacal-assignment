export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-gray-900 to-black">
      <h2 className="text-5xl font-extrabold mb-4">Welcome to Lunacal</h2>
      <p className="text-gray-400 text-lg mb-8 max-w-xl">
        We design modern scheduling tools that bring warmth and creativity to every meeting.
      </p>
      <a
        href="#projects"
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition"
      >
        View Projects
      </a>
    </section>
  );
}
