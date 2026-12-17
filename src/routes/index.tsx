import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import RootLayout from "../layouts/RootLayout";
import Info from "../pages/Info"
import Sources from "../pages/Sources";
import Simulate from "../pages/Simulate";


const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "/info", element: <Info /> },
            { path: "/simulate", element: <Simulate /> },
            { path: "/sources", element: <Sources /> }
        ]
    }
])

export default router;