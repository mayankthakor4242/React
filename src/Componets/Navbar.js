import React from 'react'
import { Link, Links } from 'react-router-dom';
function Navbar(props) {
  return (
    // <nav className={`navbar navbar-${props.Mode} bg-${props.Mode}`}>
    //   <div className="container-fluid">
    //     <Link
    //       className={`navbar-brand text-${
    //         props.Mode === "dark" ? "light" : "dark"
    //       }`}
    //       to="/"
    //     >
    //       {props.title}
    //     </Link>

    //     <ul className="navbar-nav flex-row">
    //       <li className="nav-item mx-2">
    //         <Link
    //           className={`nav-link text-${
    //             props.Mode === "dark" ? "light" : "dark"
    //           }`}
    //           to="/"
    //         >
    //           Home
    //         </Link>
    //       </li>

    //       <li className="nav-item mx-2">
    //         <Link
    //           className={`nav-link text-${
    //             props.Mode === "dark" ? "light" : "dark"
    //           }`}
    //           to="/about"
    //         >
    //           About
    //         </Link>
    //       </li>
    //     </ul>

    //     <div className="form-check form-switch">
    //       <input
    //         className="form-check-input"
    //         type="checkbox"
    //         id="switchCheckDefault"
    //         onChange={props.toggleMode}
    //         checked={props.Mode === "dark"}
    //       />
    //       <label
    //         className={`form-check-label text-${
    //           props.Mode === "light" ? "dark" : "light"
    //         }`}
    //         htmlFor="switchCheckDefault"
    //       >
    //         Enable Dark Mode
    //       </label>
    //     </div>
    //   </div>
    // </nav>
     <nav className={`navbar navbar-${props.Mode} bg-${props.Mode}`}>
      <div className="container-fluid">
        <a
          className={`navbar-brand text-${
            props.Mode === "dark" ? "light" : "dark"
          }`}
          href="#"
        >
          {props.title}
        </a>

        <ul className="navbar-nav flex-row">
          <li className="nav-item mx-2">
            <a
              className={`nav-link text-${
                props.Mode === "dark" ? "light" : "dark"
              }`}
              href="#"
            >
              Home
            </a>
          </li>

          <li className="nav-item mx-2">
            <a
              className={`nav-link text-${
                props.Mode === "dark" ? "light" : "dark"
              }`}
              href="#"
            >
              About
            </a>
          </li>
        </ul>

        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            id="switchCheckDefault"
            onChange={props.toggleMode}
            checked={props.Mode === "dark"}
          />
          <label
            className={`form-check-label text-${
              props.Mode === "light" ? "dark" : "light"
            }`}
            htmlFor="switchCheckDefault"
          >
            Enable Dark Mode
          </label>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


