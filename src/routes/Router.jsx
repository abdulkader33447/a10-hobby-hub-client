import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import LogIn from "../pages/LogIn";
import Register from "../pages/Register ";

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
    path:"/register",
    element:<Register/>
  }
]);
export default router;
