import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import LogIn from "../pages/LogIn";
import Register from "../pages/Register ";
import AllGroups from "../pages/AllGroups";
import CreateGroup from "../pages/CreateGroup";
import MyGroup from "../pages/MyGroup";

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
  {
    path: "/create-group",
    element: <CreateGroup />,
  },
  {
    path: "/my-group",
    element: <MyGroup />,
  },
]);
export default router;
