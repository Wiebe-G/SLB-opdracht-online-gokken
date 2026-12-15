import type { ReactElement } from "react";
import Accordeon from "./components/Accordeon"

export default function Info() {

    let Child1: ReactElement = HoeZitDitChild();
    let Child2: ReactElement = PreventionChild();
    let Child3: ReactElement = SolutionChild();

    return (
        <>
            <div className="grid grid-cols-[1fr_3fr_1fr] text-center text-black">
                <div></div>
                <div>
                    <Accordeon title={"Hoe zit dit?"} child={Child1} />
                    <Accordeon title={"Hoe voorkom ik dit zelf?"} child={Child2} />
                    <Accordeon title={"Oplossingen?"} child={Child3} />
                </div>
                <div></div>
            </div>
        </>
    )
}

function HoeZitDitChild() {
    return (
        <div>
            Test
        </div>
    )
}

function PreventionChild() {
    return (
        <div>
            test 2
        </div>
    )
}

function SolutionChild() {
    return (
        <div>
            test 3
        </div>
    )
}