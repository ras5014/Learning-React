# React Router Notes

This project uses **React Router v8** (the `react-router` package — not `react-router-dom`) with the data router API: `createBrowserRouter` + `RouterProvider`.

Stack: Vite + React 19 + TypeScript + Tailwind CSS 4.

## File overview

```
src/
├── main.tsx                    # Mounts <App /> to #root — router lives in App now
├── App.tsx                     # Route tree + RouterProvider (the heart of routing)
├── layouts/
│   └── MainLayout.tsx          # Shared nav + <Outlet /> for every page
└── pages/
    ├── HomePage.tsx            # "/"
    ├── AboutPage.tsx           # "/about"
    ├── ProfilePage.tsx         # "/profiles" — nested layout with its own <Outlet />
    ├── ProfileDetails.tsx      # "/profiles/:profileId" — uses useParams
    └── ProfileDetailsPage.tsx  # duplicate of ProfileDetails — safe to delete
```

## Resulting URL map

| URL             | Renders                                    |
| --------------- | ------------------------------------------ |
| `/`             | MainLayout → HomePage                      |
| `/about`        | MainLayout → AboutPage                     |
| `/profiles`     | MainLayout → ProfilePage (list only)       |
| `/profiles/1`   | MainLayout → ProfilePage → ProfileDetails  |

---

## `src/main.tsx` — entry point

Router setup was moved **out** of here. It just renders `<App />`:

```tsx
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(<App />);
```

> **Why?** Keeping the router in `App.tsx` makes the route tree easy to see in one file, and `main.tsx` stays a pure bootstrap file.

---

## `src/App.tsx` — route tree

```tsx
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProfilePage from "./pages/ProfilePage";
import ProfileDetails from "./pages/ProfileDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,              // layout route — wraps every child
    errorElement: <div>404 Not Found!</div>,
    children: [
      { path: "/",      Component: HomePage },
      { path: "/about", Component: AboutPage },
      {
        path: "profiles",               // RELATIVE — no leading slash
        Component: ProfilePage,         // itself a layout for its children
        children: [
          { path: ":profileId", Component: ProfileDetails },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
```

### What to notice

- **`createBrowserRouter`** takes a route config array. The router object is created once, at module level — not inside the component.
- **`Component:` (capital C)** is the v8 data-router way of pointing a route at a component. `element:` also works but `Component` is the newer convention.
- **`children` paths are relative**: `"profiles"` and `":profileId"` have no leading `/`, so they append to the parent path → `/profiles/:profileId`. Writing `"/profiles"` here would make it absolute and break the nesting.
- **`errorElement`** catches errors from that route and its children — a lightweight alternative to a `path: "*"` catch-all.

---

## `src/layouts/MainLayout.tsx` — persistent layout

```tsx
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
          <li><Link to={"/"}>Home</Link></li>
          <li><Link to={"/about"}>About</Link></li>
          <li><Link to={"/profiles"}>Profiles</Link></li>
        </ul>
      </nav>
      <Outlet />   {/* <-- child route renders HERE */}
    </div>
  );
}
```

### Layout routes + `<Outlet />`

A route with `children` renders its `Component` as a wrapper. The matched child component renders inside the parent's `<Outlet />`. `MainLayout` stays mounted (nav always visible) while child pages swap out. `ProfilePage` does the same thing one level deeper.

---

## `src/pages/ProfilePage.tsx` — nested layout + `NavLink`

```tsx
import { NavLink, Outlet } from "react-router";

export default function ProfilePage() {
  const profiles = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
    { id: 3, name: "Alice Johnson" },
  ];
  return (
    <div>
      <h1>All Profiles Layout</h1>
      <ul>
        {profiles.map((profile) => (
          <li key={profile.id}>
            <NavLink
              to={`/profiles/${profile.id}`}
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "text-red-500 bg-amber-200 p-2" : ""
              }
            >
              {profile.name}
            </NavLink>
          </li>
        ))}
      </ul>
      <Outlet />   {/* <-- ProfileDetails renders HERE */}
    </div>
  );
}
```

### `Link` vs `NavLink`

| Component | Use for                          | Active state? |
| --------- | -------------------------------- | ------------- |
| `Link`    | plain navigation (MainLayout nav) | no            |
| `NavLink` | nav where you highlight current page | yes, via `isActive` |

`NavLink`'s `className`/`style`/`children` can be a **function** receiving `{ isActive, isPending, isTransitioning }` — used above to style the active profile link.

---

## `src/pages/ProfileDetails.tsx` — dynamic params

```tsx
import { useParams } from "react-router";

export default function ProfileDetails() {
  const params = useParams<{ profileId: string }>();
  const profileId = params.profileId;
  return <h1>Hello! {profileId}</h1>;
}
```

`:profileId` in the route path becomes `params.profileId`. The generic `<{ profileId: string }>` types it — params are always strings.

---

## Simple pages

`HomePage.tsx` and `AboutPage.tsx` are plain presentational components — no router APIs needed since the layout/`Outlet` plumbing handles them.

```tsx
// HomePage.tsx
export default function HomePage() {
  return (
    <div>
      <h1 className="text-amber-300">Home Page</h1>
      <p>This is my home page</p>
    </div>
  );
}
```

---

## Key concepts cheat sheet

- **`createBrowserRouter`** — data router API; enables loaders, actions, `errorElement`.
- **`RouterProvider`** — renders the router; `App` needs no routing JSX.
- **Layout route** — a route with `children`; its component wraps children via `<Outlet />`.
- **Relative vs absolute paths** — child paths without `/` append to parent; with `/` they reset to root.
- **Dynamic segment** — `:profileId` → `useParams()`.
- **`Link` / `NavLink`** — client-side nav; `NavLink` exposes `isActive`.

## TODO / gotchas

- [ ] `App.tsx` imports `./pages/ProfileDetails` — `ProfileDetailsPage.tsx` is an unused duplicate; delete it.
- [ ] For real apps, prefer route `loader`s/`action`s over fetching inside components.
- [ ] Deep links (`/profiles/1` on refresh) need SPA fallback — Vite dev handles it; static hosts need a rewrite to `index.html`.
