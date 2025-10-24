export default function Projects() {
  return (
    <section id="projects" className="py-20 text-center bg-gray-950">
      <h2 className="text-4xl font-bold mb-10 text-purple-400">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {/* Project Card 1 */}
        <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-white">Lunacal Dashboard</h3>
          <p className="text-gray-400">Interactive calendar scheduling dashboard using Next.js.</p>
        </div>

        {/* Project Card 2 */}
        <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-white">AI Meeting Helper</h3>
          <p className="text-gray-400">Smart assistant that summarizes meetings automatically.</p>
        </div>

        {/* Project Card 3 */}
        <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-white">Portfolio Website</h3>
          <p className="text-gray-400">Personal website with animations and responsive design.</p>
        </div>
      </div>
    </section>
  );
}

