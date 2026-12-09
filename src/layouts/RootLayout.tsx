import { Outlet } from "react-router-dom"
import TopBar from "../TopBar"

function RootLayout() {
    return (
        <div className="w-screen h-screen bg-gray-200 text-white">
            <TopBar />
            <Outlet />
        </div>
    )
}

export default RootLayout