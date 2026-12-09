import HomeCard from "./components/HomeCard";


export default function Home() {
    return (
        <>
            <div className="h-[calc(100vh-60px)]">
                <div className="grid grid-cols-[1fr_5fr_1fr] h-full overflow-hidden">
                    <div></div>
                    <div className="grid grid-rows-[2fr_4fr_2fr] place-items-center rounded-2xl overflow-hidden">
                        <div></div>
                        <div className="grid grid-cols-2 p-2 bg-sky-300 rounded-xl">
                            <HomeCard />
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