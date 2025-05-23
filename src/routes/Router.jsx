import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import LogIn from "../pages/LogIn";
import Register from "../pages/Register ";
import AllGroups from "../pages/AllGroups";
import CreateGroup from "../pages/CreateGroup";
// import MyGroup from "../pages/MyGroup";
import Loading from "../pages/Loading";
import PrivateRoute from "../privateRoute/PrivateRoute";
import GroupDetail from "../pages/GroupDetail";
import MyGroups from "../pages/MyGroups";
import UpdateGroup from "../pages/UpdateGroup";
import Error from "../pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    loader: () =>
      fetch(
        "https://abdulkader-assignment-10-server-pzg4iofw3.vercel.app/group"
      ),
    hydrateFallbackElement: <Loading />,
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
    loader: () =>
      fetch(
        "https://abdulkader-assignment-10-server-pzg4iofw3.vercel.app/group"
      ),
    hydrateFallbackElement: <Loading />,
    element: <AllGroups />,
  },
  {
    path: "/create-group",
    element: (
      <PrivateRoute>
        <CreateGroup />
      </PrivateRoute>
    ),
  },
  {
    path: "/group-detail/:id",
    loader: ({ params }) =>
      fetch(
        `https://abdulkader-assignment-10-server-pzg4iofw3.vercel.app/group/${params.id}`
      ),
    hydrateFallbackElement: <Loading />,
    element: (
      <PrivateRoute>
        <GroupDetail />
      </PrivateRoute>
    ),
  },
  {
    path: "/myGroups",
    element: (
      <PrivateRoute>
        <MyGroups />
      </PrivateRoute>
    ),
  },
  {
    path: "/updateGroup/:id",
    loader: ({ params }) =>
      fetch(
        `https://abdulkader-assignment-10-server-pzg4iofw3.vercel.app/group/${params.id}`
      ),
    hydrateFallbackElement: <Loading />,
    element: (
      <PrivateRoute>
        <UpdateGroup />
      </PrivateRoute>
    ),
  },
  {
    path: "/*",
    element: <Error />,
  },
]);
export default router;
