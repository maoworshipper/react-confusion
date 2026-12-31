import { useState } from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';
import { asset } from '../shared/asset';

function Header() {
  const [isNavOpen, setNavOpen] = useState(false);

  return (
    <>
      <Navbar expand="md" expanded={isNavOpen} onToggle={setNavOpen} variant="dark" data-bs-theme="dark">
        <div className="container">
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Brand as={Link} to="/home" className="me-auto">
            <img src={asset('assets/images/logo.png')} height="30" width="41" alt="Ristorante Con Fusion" />
          </Navbar.Brand>
          <Navbar.Collapse id="main-nav">
            <Nav onClick={() => setNavOpen(false)}>
              <NavLink className="nav-link" to="/home">
                <span className="fa fa-home fa-lg"></span> Home
              </NavLink>
              <NavLink className="nav-link" to="/aboutus">
                <span className="fa fa-info fa-lg"></span> About Us
              </NavLink>
              <NavLink className="nav-link" to="/menu">
                <span className="fa fa-list fa-lg"></span> Menu
              </NavLink>
              <NavLink className="nav-link" to="/contactus">
                <span className="fa fa-address-card fa-lg"></span> Contact
              </NavLink>
            </Nav>
          </Navbar.Collapse>
        </div>
      </Navbar>
      <div className="jumbotron">
        <div className="container">
          <div className="row row-header">
            <div className="col-12 col-sm-6">
              <h1>Ristorante Con Fusion</h1>
              <p>We take inspiration from the World's best cuisines, and create a unique fusion experience. Our lipsmacking creations will tickle your culinary senses!</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
