import BackButton from "@/components/PreviousPageButton";
import dynamic from "next/dynamic";
import Link from "next/link";

const HeavyTextBlock = dynamic(()=> import("@/components/HeavyTextBlock"));


export default function DeshboardPage() {
    return(
        <main>
            <BackButton />
            <h1>Dashboard</h1>
            <Link className="bg-red-500" href='/products'>Start Shoping</Link>
            <HeavyTextBlock />
        </main>
    )
}