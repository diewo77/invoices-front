import { Link, Route, Routes } from 'react-router-dom';

function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Billing App – Invoices Front</h1>
      <p className="mt-2 opacity-70">Welcome! This SPA will talk to the Go API.</p>
      <div className="mt-4 flex gap-2">
        <Link to="/login" className="btn btn-primary">Login</Link>
        <Link to="/invoices" className="btn">Invoices</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl">Billing App</Link>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<div className="p-6">Login TBD</div>} />
        <Route path="/invoices" element={<div className="p-6">Invoices TBD</div>} />
      </Routes>
    </div>
  );
}
