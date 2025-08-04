// import React from 'react'
import { headerLogo } from '../assets/images'
// import { hamburger } from '../assets/icons'
// import { navLinks } from '../constants'
// import { Link } from 'react-router-dom';


// const Nav = () => {
//   return (
//     <header className="padding-x py-8 absolute z-10 w-full">
//       <nav className="flex justify-between items-center max-container">
//         <a href="/">
//           <img
//             src={headerLogo}
//             alt="Logo"
//             width={260}
//             height={60}
//           />
//         </a>
//         <ul className='flex-1 flex justify-center items-center gap-16 max-lg:hidden'>
//           {navLinks.map((item) => (
//             <li key={item.label}>
//               <a 
//                 href={item.href}
//                 className='font-montserrat leading-normal text-lg text-slate-gray'
//                 >
//                   {item.label}
//                 </a> 
//             </li>
//           ))}
//         </ul>
//         <div className="hidden max-lg:block">
//           <img
//             src={hamburger}
//             alt="Hamburger"
//             width={25}
//             height={25}
//           />
//         </div>
//       </nav>
//     </header>
//   )
// }

// export default Nav

import React from 'react';
import { Link, useLocation } from "react-router-dom";
// import astronautHelmet from "../assets/astronaut-helmet.png";
// import deadEye from "../assets/dead-eye.png";
// import stack from "../assets/stack.png";
// import envelope from "../assets/envelope.png";
import "../Navigation/nav2.css";

export default function Nav() {
  const location = useLocation();

  const getNavPositionClass = () => {
      switch (location.pathname) {
          case "/":
              return "nav-about";
          case "/skills":
              return "nav-skills";
          case "/projects":
              return "nav-projects";
          case "/contact":
              return "nav-contact";
          default:
              return "";
      }
  };

  const NavPositionClass = getNavPositionClass();

  const isCurrentPage = (navClass) => {
      return navClass === NavPositionClass;
  };

  const renderNavLink = (to, label, navClass) => {
      const isCurrent = isCurrentPage(navClass);
      const linkClass = isCurrent ? "nav-link current" : "nav-link";

      return (
          <Link to={to} className={linkClass}>
              {label} {/* Render the text label instead of an image */}
          </Link>
      );
  };

  return (
      <nav className={`nav ${NavPositionClass}`}>
        <img
            src={headerLogo}
            alt="Logo"
            width={260}
            height={60}
          />
          {renderNavLink("/", "Home", "nav-about")}
          {renderNavLink("/skills", "Products", "nav-skills")}
          {renderNavLink("/projects", "About Us", "nav-projects")}
          {renderNavLink("/contact", "Contact", "nav-contact")}
      </nav>
  );
}
