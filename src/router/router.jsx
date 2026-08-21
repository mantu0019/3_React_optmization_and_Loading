import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import Loading from "../components/Loading";
import ProductGridSkeleton from "../components/Skeleton";
import ErrorBoundary from "../components/ErrorBoundary";

const Layout = lazy(() => import("../pages/Layout"));
const Home = lazy(() => import("../pages/Home"));

// const Loading = lazy(() => import("../components/Loading"));

const Product = lazy(() => import("../pages/Product"));
const Contact = lazy(() => import("../pages/Contact"));
const About = lazy(() => import("../pages/About"));
const Users = lazy(() => import("../pages/Users"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Loading />}>
            <Home />,
          </Suspense>
        ),
      },
      {
        path: "product",
        element: (
          <ErrorBoundary>
            <Suspense fallback={<ProductGridSkeleton />}>
              <Product />,
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: "contact",
        element: (
          <Suspense fallback={<Loading />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "about",
        element: (
          <Suspense fallback={<Loading />}>
            <About />,
          </Suspense>
        ),
      },
      {
        path: "users",
        element: (
          <Suspense fallback={<Loading />}>
            <Users />,
          </Suspense>
        ),
      },
    ],
  },
]);
