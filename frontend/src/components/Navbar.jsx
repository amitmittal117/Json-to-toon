export function Navbar() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-cyan-700 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-20 py-6">
          <h1 className="text-3xl font-bold tracking-wide">JSON ↔ TOON Converter</h1>
        </div>
      </header>
      
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-gray-800 text-gray-300 py-3 text-sm">
        <p className="m-0">JSON to TOON Converter v1.0.0 | Built with React + Ant Design + FastAPI</p>
      </footer>
    </>
  )
}
