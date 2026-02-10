import { Outlet } from "react-router-dom";
import AppNav from "./AppNav";

function Layout() {
  return (
    <div>
      <AppNav />
      <Outlet />
      <footer>
        <h2>This is Footer</h2>
      </footer>
    </div>
  );
}

export default Layout;
