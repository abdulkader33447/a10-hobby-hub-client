import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import LogIn from "../pages/LogIn";
import Register from "../pages/Register ";
import AllGroups from "../pages/AllGroups";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LogIn />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/all-group",
    element: <AllGroups />,
  },
]);
export default router;
