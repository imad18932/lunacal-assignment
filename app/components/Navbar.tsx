export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white py-4 px-6 flex items-center justify-between shadow-md">
      <h1 className="text-xl font-bold tracking-wide">Lunacal</h1>

      <ul className="flex gap-6 text-sm text-gray-300">
        <li><a href="#home" className="hover:text-white">Home</a></li>
        <li><a href="#about" className="hover:text-white">About</a></li>
        <li><a href="#projects" className="hover:text-white">Projects</a></li>
        <li><a href="#contact" className="hover:text-white">Contact</a></li>
      </ul>
    </nav>
  );
}
