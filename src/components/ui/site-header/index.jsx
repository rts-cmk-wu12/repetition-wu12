import Link from "next/link";
import LoginForm from "../login-form";
import "./site-header.scss";
import ThemeSwitch from "../theme-switch";

export default function SiteHeader() {
	return (
		<header className="siteHeader">
			<Link href="/">Repetition med WU12</Link>
			<ThemeSwitch />
			<LoginForm />
		</header>
	);
}