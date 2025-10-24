export default function AboutMe() {
  return (
    <section id="about" className="py-20 text-center bg-black">
      <h2 className="text-4xl font-bold mb-6 text-purple-400">About Me</h2>
      <div className="max-w-2xl mx-auto text-gray-300 leading-relaxed">
        <p>
          Hi, I’m Mohammed Imaduddin — a passionate front-end developer who loves transforming
          complex ideas into elegant digital experiences.
        </p>
        <p className="mt-4">
          My current focus is building fast, responsive, and beautiful web apps
          using <span className="text-white font-semibold">Next.js</span> and{" "}
          <span className="text-white font-semibold">Tailwind CSS</span>.
        </p>
      </div>
    </section>
  );
}
