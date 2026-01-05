export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
      <span className="font-bold text-xl">TSF</span>

      <div className="space-x-6 text-gray-300">
        <a href="#" className="hover:text-white">Home</a>
        <a href="#" className="hover:text-white">Progetti</a>
        <a href="#" className="hover:text-white">Contatti</a>
      </div>
    </nav>
  );
}
