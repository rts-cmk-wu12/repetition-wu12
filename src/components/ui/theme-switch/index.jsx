"use client";

import { themeContext } from "@/components/providers/theme-provider";
import { useContext } from "react";

export default function ThemeSwitch() {
	const { theme, setTheme } = useContext(themeContext);

	function clickHandler(event) {
		if (event.target.checked) {
			setTheme("darkTheme");
			localStorage.setItem("theme", "darkTheme");
		} else {
			setTheme("lightTheme");
			localStorage.setItem("theme", "lightTheme");
		}
	}

	return (
		<input type="checkbox" checked={theme === "darkTheme"} onChange={clickHandler} />
	);
}