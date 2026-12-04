import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const hideNavbarPaths = ["/login", "/signup"];

  if (hideNavbarPaths.includes(location.pathname)) {
    return null;
  }

  return (
    <nav>
      {/* <Link to="/">Home</Link>
      <Link to="/About">About</Link>
      <Link to="/Contact">Contact</Link>
      <Link to="/Suscribe">Suscribe</Link> */}
    </nav>
  );
};

export default Navbar;