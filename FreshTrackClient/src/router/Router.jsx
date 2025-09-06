import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import ErrorPage from "../pages/ErrorPage";
import AddFoods from "../pages/AddFoods";
import PrivateRoute from "../firebase/AuthContext/PrivateRoute";
import MyItems from "../pages/MyItems";
import UpdateDetails from "../components/UpdateDetails";
import Fridge from "../pages/Fridge";
import DetailsPage from "../pages/Shared/DetailsPage";
import MyProfile from "../components/MyProfile";


export const router = createBrowserRouter(
    [
        {
            path: "/",
            Component: RootLayout,
            errorElement: <ErrorPage></ErrorPage>,
            children: [
                {
                    index: true,
                    loader: () => fetch("https://food-expiry-tracker-system-server-six.vercel.app/nearlyExpire"),
                    Component: Home
                },
                {
                    path: "/Register",
                    element: <Register />
                },
                {
                    path: "/login",
                    element: <Login />
                },
                {
                    path: "/addFood",
                    element: <PrivateRoute><AddFoods /></PrivateRoute>
                },
                {
                    path: "/myItems",
                    loader: () => fetch("https://food-expiry-tracker-system-server-six.vercel.app/foods"),
                    element: <PrivateRoute><MyItems /></PrivateRoute>
                },
                {
                    path: "updateDetails/:id",
                    loader: ({ params }) => fetch(`https://food-expiry-tracker-system-server-six.vercel.app/foods/${params.id}`),
                    element: <UpdateDetails />
                },
                {
                    path: "fridge",
                    loader: () => fetch("https://food-expiry-tracker-system-server-six.vercel.app/foods"),
                    element: <Fridge />
                },
                {
                    path: "detailsPage/:id",
                    loader: ({ params }) => fetch(`https://food-expiry-tracker-system-server-six.vercel.app/foods/${params.id}`),
                    element: <DetailsPage />
                },
                // {
                //     path: "fridgeCardDetails/:id",
                //     loader: ({ params }) => fetch(`https://food-expiry-tracker-system-server-six.vercel.app/foods/${params.id}`),
                //     element: <DetailsPage />
                // },
                {
                    path: "/myProfile",
                    element: <MyProfile />
                },
            ]
        },

    ]
)