import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import LogIn from "../pages/LogIn";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LogIn />,
  },
]);
export default router;
