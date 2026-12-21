import { Link, Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div>
      <div>
        <h1>I'm a Layout</h1>
        <h2>I will be visible in every children</h2>
      </div>
      <nav>
        <ul>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/about"}>About</Link>
          </li>
          <li>
            <Link to={"/profiles"}>Profiles</Link>
          </li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}
