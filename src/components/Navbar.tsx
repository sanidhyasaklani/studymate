
function Navbar() {
    return (
      <nav className="w-full bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
  
          <a href="/" className="text-2xl font-bold text-blue-700">
            StudyMate
          </a>
  
          <div className="flex items-center gap-6 text-gray-600 font-medium">
            <a href="/" className="hover:text-blue-700">Home</a>
            <a href="/dashboard" className="hover:text-blue-700">Dashboard</a>
            <a href="/about" className="hover:text-blue-700">About</a>
            <a href="/login" className="hover:text-blue-700">Login</a>
          </div>
  
        </div>
      </nav>
    )
  }
  
  export default Navbar
  