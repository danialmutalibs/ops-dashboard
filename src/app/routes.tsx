import { createBrowserRouter } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Records from "../pages/Records";
import ComponentPlayground from "../pages/ComponentPlayground";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "records",
        element: <Records />,
      },
      {
        path: "playground",
        element: <ComponentPlayground />,
      },
    ],
  },
]);
