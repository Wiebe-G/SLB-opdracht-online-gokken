import { Link } from "react-router-dom";


export default function TopBar() {
    return (
        <div className="grid grid-cols-4 place-items-center bg-cyan-500 rounded-4xl">
            <Link to={"/"} className="bg-blue-500 rounded-2xl p-4 border-2 border-black">Home pagina</Link>
            <Link to={"/info"} className="bg-blue-500 rounded-2xl p-4 border-2 border-black">Informatie</Link>
            <Link to={"/simulate"} className="bg-blue-500 rounded-2xl p-4 border-2 border-black">Simulatie</Link>
            <Link to={"/sources"} className="bg-blue-500 rounded-2xl p-4 border-2 border-black">Bronnen</Link>
        </div>
    )
}

