import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg shadow-sm" style={{ backgroundColor: "#e3f2fd" }} data-bs-theme="light">
      <div className="container-fluid">

        {/* Logo/Brand */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          <i className="bi bi-steering-wheel me-2" > </i>Driving Mitra
        </Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav items */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">
                <i className="bi bi-house-door-fill me-1"></i>Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/aboutus">
                <i className="bi bi-info-circle-fill me-1"></i>About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/contactus">
                <i className="bi bi-envelope-fill me-1"></i>Contact Us
              </Link>
            </li>


            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/facilities">
                <i className="bi bi-building-check me-1"></i>Facilities
              </Link>
            </li>

             
               <li className="nav-item">

                
              <Link className="nav-link fw-semibold" to="/TrainerRegistration">
                <i className="bi bi-journal-check me-1"></i>Trainee Registration
              </Link>
            </li> 
<li className="nav-item">
              <Link className="nav-link fw-semibold" to="/admission">
                <i className="bi-journal-plus"></i>Admission
              </Link>
            </li> 


<li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fw-semibold"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi-arrow-right-circle"></i>Know More
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="TrafficSignals">
                    <i className="bi-stoplights"></i>Traffic Signals
                  </a>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <a className="dropdown-item" href="DrivingRules">
                    <i className="bi-card-checklist"></i>Driving Rules
                  </a>
                </li>


                
             
                
              </ul>
            </li>
        
            
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fw-semibold"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-three-dots me-1"></i>Login
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="AdminLogin">
                    <i className="bi bi-gear me-1"></i>Admin Login
                  </a>
                </li>
                <li><hr className="dropdown-divider" /></li>

                <li>
                  <a className="dropdown-item" href="TrainerLogin">
                    <i className="bi bi-people me-1"></i>Trainee Login
                  </a>
                </li>
              </ul>
            </li>
          </ul>



          {/* Search Form
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              <i className="bi bi-search"></i>
            </button>
          </form> */}
        </div>
      </div>
    </nav>
  );
};

export default Header;
