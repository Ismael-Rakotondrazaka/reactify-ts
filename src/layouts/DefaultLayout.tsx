import { Link, Outlet } from "@tanstack/react-router";
import type { FunctionComponent } from "react";

interface DefaultLayoutProps {}

const DefaultLayout: FunctionComponent<DefaultLayoutProps> = () => {
  return (
    <>
      <header>
        <div className="p-2 flex gap-2">
          <Link to="/" className="[&.active]:font-bold">
            Home
          </Link>
          <Link to="/number-list" className="[&.active]:font-bold">
            Number List
          </Link>
          <Link to="/about" className="[&.active]:font-bold">
            About
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default DefaultLayout;
