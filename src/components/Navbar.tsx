import Link from "next/link";

export default function NavBar() {
    return (
        <nav className="container flex flex-wrap items-center justify-between mx-auto p-8">
            <Link href='/' className="font-bold text-3xl">Les Nouvelles</Link>
            <div className="space-x-4 text-xl">
                <Link href='/sports'>Sports</Link>
                <Link href='/cegep'>Cégep</Link>
                <Link href='/informatique'>Informatique</Link>
                <Link href='/politiques'>Politiques</Link>
            </div>
        </nav>
    )
}