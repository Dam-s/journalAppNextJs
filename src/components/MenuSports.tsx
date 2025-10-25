import Link from "next/link";

export default function MenuSports() {
    return (
        <nav className="flex flex-wrap justify-between mx-auto p-2 bg-black text-white">
            <Link href='/sports' className="font-bold text-xl">Les Sports</Link>
            <div className="space-x-4">
                <Link href='/sports/canadiens'>Canadiens</Link>
                <Link href='/sports/gaulois'>Gaulois</Link>
                <Link href='/sports/nhl'>NHL</Link>
            </div>
        </nav>
    )
}