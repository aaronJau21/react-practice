import { lazy, type JSX, type LazyExoticComponent } from "react";
import { NoLazy } from "../01-lazyload/layout/NoLazy";

type JSXComponent = () => JSX.Element;

interface IRoute {
  to: string;
  path: string;
  Component: LazyExoticComponent<JSXComponent> | JSXComponent;
  name: string;
}

const LazyLayout = lazy(() => import("../01-lazyload/layout/LazyLayout"));

export const routes: IRoute[] = [
  {
    to: "/lazy",
    path: "/lazy/*",
    Component: LazyLayout,
    name: "Lazy Layout",
  },
  {
    to: "/no-lazy",
    path: "/no-lazy",
    Component: NoLazy,
    name: "No Lazy",
  },
];
