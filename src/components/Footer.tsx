
function Footer() {
    return (
      <footer className="bg-gray-900 text-gray-300 px-6 py-10 mt-12">
        <div className="max-w-6xl mx-auto">
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  
            <div>
              <h2 className="text-2xl font-bold text-white">
                StudyMate
              </h2>
              <p className="mt-3 text-sm text-gray-400">
                Your personal companion for smarter and organized learning.
              </p>
            </div>
  
            <div>
              <h3 className="font-semibold text-white mb-3">
                Quick Links
              </h3>
              <div className="flex flex-col gap-2 text-sm">
                <a href="/" className="hover:text-white">Home</a>
                <a href="/dashboard" className="hover:text-white">Dashboard</a>
                <a href="/about" className="hover:text-white">About</a>
                <a href="/login" className="hover:text-white">Login</a>
              </div>
            </div>
  
            <div>
              <h3 className="font-semibold text-white mb-3">
                Connect
              </h3>
              <p className="text-sm text-gray-400">
                Made for students, built for better learning.
              </p>
            </div>
  
          </div>
  
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
            © 2027 StudyMate. All rights reserved.
          </div>
  
        </div>
      </footer>
    )
  }
  
  export default Footer
  