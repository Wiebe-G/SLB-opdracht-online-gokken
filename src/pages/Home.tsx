import gamba from "../assets/gamba.png"

export default function Home() {
    return (
        <>
            <div className="h-[calc(100vh-60px)">
                <div className="border-2 border-sky-300 flex justify-center h-full">
                    <div className=" bg-blue-300 text-black w-2/3 grid grid-cols-[2fr_3fr] place-items-center">
                        <p>Test</p>
                        <div>
                            <img src={gamba} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}