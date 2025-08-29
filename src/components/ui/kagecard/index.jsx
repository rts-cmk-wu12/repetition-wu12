import { formatCurrency } from "@/utils/currency";
import Link from "next/link";
import "./kagecard.scss";

export default function KageCard({ kageperson }) {
	return (
		<Link href={`/kageperson/${kageperson.slug}`}>
			<article className="kageCard">
				<h2 className="kageCard__heading">{kageperson.name}</h2>
				<span className="kageCard__text">{formatCurrency(kageperson.price)}</span>
			</article>
		</Link>
	);
}