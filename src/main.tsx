import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "yet-another-react-lightbox/styles.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProjectPage from "./pages/ProjectPage.tsx";
import App from "./App.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/projects/:id",
    element: <ProjectPage />,
  },
],
{
    basename: import.meta.env.BASE_URL,
  });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
