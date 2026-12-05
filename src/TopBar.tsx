import { Link } from "react-router-dom";


export default function TopBar() {
    return (
        <div className="grid grid-cols-3 place-items-center bg-cyan-500 rounded-4xl">
            <Link to={"/"} className="bg-indigo-500 rounded-2xl p-4">Home pagina</Link>
            <Link to={"/info"} className="bg-indigo-500 rounded-2xl p-4">Informatie</Link>
            <Link to={"/sources"} className="bg-indigo-500 rounded-2xl p-4">Bronnen</Link>
        </div>
    )
}

