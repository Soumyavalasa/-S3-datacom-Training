
import { Link, Routes, Route } from "react-router-dom";
import GetProduct from './GetProduct.jsx';
import Delete from './Delete.jsx';
import GetOne from './GetOne.jsx';
import InsertProduct from './InsertProduct.jsx';
import Update from './Update.jsx';
import Home from "./Home.jsx";
import './App.css';

const App = () => {
  return (
    <>
      <div className="app-container">

        {/* Header */}
        <header className="header">
          <h1>Product Management</h1>
          <p>Invoice Management Application</p>
        </header>

        {/* Navigation */}
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/insert">Insert Product</Link>
          <Link to="/update">Update Product</Link>
          <Link to="/getOne">Get One Product</Link>
          <Link to="/getAll">Get All Products</Link>
          <Link to="/delete">Delete Product</Link>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/insert" element={<InsertProduct />} />
            <Route path="/update" element={<Update />} />
            <Route path="/getOne" element={<GetOne />} />
            <Route path="/getAll" element={<GetProduct />} />
            <Route path="/delete" element={<Delete />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <h3>Copyright © MET-2026</h3>
          <p>Product Management Invoice Application</p>
        </footer>

      </div>
    </>
  );
};

export default App;
