import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return <h2 className="text-center mt-4">About Page</h2>;
}

function Contact() {
  return <h2 className="text-center mt-4">Contact Page</h2>;
}

function Home() {
  return (
    <div className="text-center">
      <div className="alert alert-primary mt-4" role="alert">
        <h2 className="alert-heading">Welcome to the Home Page</h2>
        <p>This is a simple React app styled with Bootstrap.</p>
      </div>

      <div className="d-grid gap-2 col-6 mx-auto my-4">
        <a 
          href="https://react.dev" 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-outline-info"
        >
          Go to React Docs
        </a>

        <a 
          href="/files/guide.pdf" 
          target="_blank" 
          className="btn btn-outline-success"
        >
          Download Guide (PDF)
        </a>

        <a 
          href="/files/manual.docx" 
          target="_blank" 
          className="btn btn-outline-warning"
        >
          Download Manual
        </a>

        <a 
          href="#section1" 
          className="btn btn-outline-secondary"
        >
          Jump to Section 1
        </a>

        <a 
          href="#section2" 
          className="btn btn-outline-secondary"
        >
          Jump to Section 2
        </a>
      </div>

      <div className="mt-5" id="section1">
        <div className="card">
          <div className="card-body">
            <h3 className="card-title">Section 1</h3>
            <p className="card-text">This is a specific point in the page.</p>
          </div>
        </div>
      </div>

      <div className="mt-5" id="section2">
        <div className="card">
          <div className="card-body">
            <h3 className="card-title">Section 2</h3>
            <p className="card-text">This is another specific point in the page.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
