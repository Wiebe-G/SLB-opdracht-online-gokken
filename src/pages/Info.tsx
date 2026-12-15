import Accordeon from "./components/Accordeon"

export default function Info() {
    return (
        <>
            <div className="grid grid-cols-[1fr_3fr_1fr] text-center text-black">
                <div></div>
                <div>
                    <Accordeon title={"Hoe zit dit?"} child={"te"} />
                    <Accordeon title={"Hoe voorkom ik dit zelf?"} child={"st"} />
                    <Accordeon title={"Oplossingen?"} child={"1"} />
                </div>
                <div></div>
            </div>
        </>
    )
}