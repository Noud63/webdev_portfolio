import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Layout from "./pages/Layout.tsx";
import Home from "./components/Home.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProjectPage from "./pages/ProjectPage.tsx";
// import ProjectsSelect from "./components/ProjectsSelect.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/projects/:id",
        element: <ProjectPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
