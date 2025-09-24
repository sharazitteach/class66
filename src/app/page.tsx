import React from 'react'

const page = () => {
  return (
    <div>
       <div className="flex flex-col min-h-screen">
      <header className="flex justify-between items-center p-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <h1 className="font-bold text-2xl">TechZone</h1>
        <nav className="space-x-4">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Products</a>
          <a href="#" className="hover:underline">Support</a>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-xl">
          <h2 className="text-5xl font-extrabold text-gray-800">Upgrade Your Life</h2>
          <p className="mt-4 text-gray-600">Explore premium electronics with next-gen features</p>
          <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700">
            Explore Store
          </button>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-400 text-sm text-center py-4">
        Powered by TechZone © 2025
      </footer>
    </div>
    </div>
  )
}

export default page
