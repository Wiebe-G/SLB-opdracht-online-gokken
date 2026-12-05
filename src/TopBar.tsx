import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

export default function TopBar() {
    return (
        <BrowserRouter>
            <div className="grid grid-cols-3 place-items-center bg-cyan-500 rounded-4xl">
                <Link to={"/"} className="bg-indigo-500 rounded-2xl p-4">Test 1</Link>
                <Link to={"/test"} className="bg-indigo-500 rounded-2xl p-4">Test 2</Link>
                <Link to={"/test2"} className="bg-indigo-500 rounded-2xl p-4">Test 3</Link>
            </div>


            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/test" element={<Test />}></Route>
            </Routes>
        </BrowserRouter>
    )
}


function Home() {
    return <div>Home</div>
}

function Test() {
    return <div>Test</div>
}
function test2() {
    return <div>Test2</div>
}


