import type { ReactElement } from "react";

interface Props {
    title: string;
    child: ReactElement;
}

export default function Accordeon({ title, child }: Props) {
    return (
        <>
            <div className="w-full max-w-lg mx-auto divide-y">
                <details name="accordeon" className="group py-4">
                    <summary className="flex justify-between cursor-pointer list-none font-semibold">
                        {title}
                        <svg className="w-5 h-5 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </summary>
                    <p className="mt-2 text-gray-600">
                        {child}
                    </p>
                </details>
            </div>
        </>
    )
}