export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 shadow bg-white">
      <h1 className="text-2xl font-bold text-blue-600">
        AI Recruitment
      </h1>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
        Analyze Resume
      </button>
    </nav>
  );
}