import NavBar from "../components/Navbar/NavBar";
import { Outlet } from "react-router-dom";
function Layout() {
  return (
    <main>
      <NavBar />
      <Outlet />
    </main>
  );
}
export default Layout;

