import gamba from "../../assets/gamba.png"

export default function HomeCard() {
    return (
        <>
            <div>
                <h1 className="text-center">Hoe online gokken je leven verpest</h1>
                <p>
                    Sinds de legalisatie van online gokken in oktober 2021,
                    zijn er steeds meer jongeren met gokschulden.
                    <br />
                    Op deze website ga ik drie dingen behandelen:
                    <ol>
                        <li>Hoe zit dat eigenlijk? </li>
                        <li>Hoe kun je voorkomen dat je zelf in schuldhulpverlening belandt?</li>
                        <li>En hoe kunnen we het oplossen?</li>
                    </ol>
                </p>
            </div>
            <div>
                <img src={gamba} alt="" className="p-4 rounded-4xl w-full" />
            </div>
        </>
    )
}