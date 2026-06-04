import { Link, Route, Routes } from 'react-router-dom';

function Home() {
  return (
    <div className="container py-5">
      <h1 className="mb-3">OctoFit Tracker</h1>
      <p className="lead">Modern React 19 + Vite starter for the OctoFit Tracker frontend.</p>
      <p>Use this app to build activity logging, team management, and leaderboards.</p>
    </div>
  );
}

function About() {
  return (
    <div className="container py-5">
      <h1 className="mb-3">About</h1>
      <p className="lead">The backend will run on port 8000 and MongoDB on port 27017.</p>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/">OctoFit</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}
