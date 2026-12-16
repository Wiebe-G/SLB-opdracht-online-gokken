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
        <div className="flex flex-col text-black">
            <h1 className="font-bold">1/10/2021: Het begin van de problemen</h1>
            <br />
            <p>
                Op 1 oktober 2021 werd online gokken in Nederland legaal.
                Snel waren er al meerdere online goksites beschikbaar in Nederland.
                <br />
                De grootste van deze is verreweg TOTO.
                <br />
                TOTO, eigendom van de Nederlandse overheid,
                laat mensen inzetten op sportwedstrijden, maar heeft ook een online casino.
            </p>
            <br />
            <h1 className="font-bold">Gokverslaafden en gokschulden</h1>
            <br />
            <p>
                Na de legalisering kwamen er veel meer mensen terecht in schuldhulpverlening.
                De grootste boosdoener? Gokschulden.
                <br />
                Vooral jongeren zijn hier kwetsbaar voor.
                Reclames op platforms als Instagram trekken veel jongeren naar deZe websites, wat gevaarlijker is dan een echt casino.
                Op deze websites zit er meestal geen limiet, en bij de weinige waar dat wel is, kan dat zelf worden aangepast.
                <br />
                Hierdoor raken veel jongeren veel geld kwijt aan deze websites, en belanden ze in de schuldhulpverlening.
            </p>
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