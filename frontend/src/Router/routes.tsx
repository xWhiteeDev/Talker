import {createBrowserRouter} from "react-router-dom";
import {AuthLayout} from "../Contexts/AuthContext/AuthLayout";
import {GuestOnlyRoute} from "../Components/ProtectedRoute/GuestOnlyRoute";
import {ProtectedRoute} from "../Components/ProtectedRoute/ProtectedRoute";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Auth/Layouts/Login/Login";
import Register from "../Pages/Auth/Layouts/Register/Register";
import Profile from "../Pages/Profile/Profile";
import Posts from "../Pages/Home/Components/Posts/Posts";
import {LoadingPage} from "../Components/ProtectedRoute/page/LoadingPage";
import PostPage from "../Pages/Home/Components/Posts/PostPage";
import SearchPage from "../Pages/Home/Components/SearchPage/SearchPage";
import PostCreator from "../Pages/Home/Components/PostCreator/PostCreator";


const routes = createBrowserRouter([
    {
        element: <AuthLayout />,
        children: [
            {
                element: <GuestOnlyRoute />,
                children: [
                    {path: '/signin', element: <Login />},
                    {path: '/signup', element: <Register />},
                ],
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: '/', element: <Home />, children: [
                            {
                                index: true, element: <Posts />, hydrateFallbackElement: <LoadingPage />
                            },
                            {
                                path: '/post/:id',
                                element: <PostPage />,

                            },
                            {path: '/search/:query', element: <SearchPage />},
                            {path: '/profile/:id', element: <Profile></Profile>, loader: () => {console.log('Load for profile route');}},
                            {path: '/profile/me', element: <div></div>, loader: () => console.log('Load for me page')},
                            {path: '/news/:newsid', element: <div></div>, loader: () => console.log('Load for news page')},
                            {path: '/groups/:groupid', element: <div></div>, loader: () => console.log('Load for news page')},
                            {path: '/friends', element: <div></div>, loader: () => console.log('Load for friends list')},
                            {path: '/media', element: <div></div>, loader: () => console.log('Load for media')},
                            {path: '/notifications', element: <div></div>, loader: () => console.log('Load for notifications list')},
                            {path: '/settings', element: <div></div>, loader: () => console.log('Load for settings list')},
                        ]
                    },

                ]
            },
        ],
    },
]);
export default routes;