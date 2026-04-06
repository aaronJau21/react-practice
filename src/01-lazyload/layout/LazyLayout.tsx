import { lazy } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router";

const LazyPage1 = lazy(() => import("../pages/LazyPage1"));
const LazyPage2 = lazy(() => import("../pages/LazyPage2"));
const LazyPage3 = lazy(() => import("../pages/LazyPage3"));

export const LazyLayout = () => {
  return (
    <div>
      <h1>LazyLayout</h1>
      <ul>
        <li>
          <NavLink to="/lazy/lazy1">Lazy 1</NavLink>
        </li>
        <li>
          <NavLink to="/lazy/lazy2">Lazy 2</NavLink>
        </li>
        <li>
          <NavLink to="/lazy/lazy3">Lazy 3</NavLink>
        </li>
      </ul>

      <Routes>
        <Route path="lazy1" element={<LazyPage1 />} />
        <Route path="lazy2" element={<LazyPage2 />} />
        <Route path="lazy3" element={<LazyPage3 />} />

        <Route path="*" element={<Navigate to="/lazy/lazy1" replace />} />
      </Routes>
    </div>
  );
};

export default LazyLayout;
