import gamba from "../assets/gamba.png"

export default function Home() {
    return (
        <>
            <div className="h-[calc(100vh-60px)]">
                <div className="grid grid-cols-[1fr_5fr_1fr] h-full overflow-hidden">
                    <div></div>
                    <div className="grid grid-rows-[2fr_4fr_2fr] border-2 border-sky-400 place-items-center rounded-2xl overflow-hidden">
                        <div></div>
                        <div className="grid grid-cols-2 p-2">
                            <div className="bg-sky-300 rounded-xl p-4">
                                <h1 className="text-center">Hoe online gokken je leven verpest</h1>
                                <p>
                                    Sinds de legalisatie van online gokken in oktober 2021,
                                    zijn er steeds meer jongeren met gokschulden.
                                    <br />
                                    Op deze website ga ik drie dingen behandelen:
                                    <ol>
                                        <li>Hoe zit dat eigenlijk? </li>
                                        <li>Hoe kunnen we het oplossen?</li>
                                        <li>En hoe kun je voorkomen dat je zelf in schuldhulpverlening belandt?</li>
                                    </ol>
                                </p>
                            </div>
                            <div>
                                <img src={gamba} alt="" className="p-4 rounded-4xl w-full" />
                            </div>
                        </div>
                        <div></div>
                    </div>
                    <div></div>
                </div>
                {/* <div className="border-2 border-sky-300 flex justify-center h-full">
                    <div className=" bg-blue-300 text-black w-2/3 grid grid-cols-[2fr_3fr] place-items-center">
                        <p>Test</p>
                        <div>
                            <img src={gamba} alt="" />
                        </div>
                    </div>
                </div> */}
            </div>
        </>
    )
}