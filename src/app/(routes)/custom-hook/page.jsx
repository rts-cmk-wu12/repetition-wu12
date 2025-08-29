"use client";

import useFetch from "@/hooks/use-fetch";

export default function CustomHookPage() {
	const { data, error, loading } = useFetch("kagepersoner");

	return (
		<>
			{loading && <p>Indlæser...</p>}
			{error && <p>Noget gik galt!</p>}
			<ul>
				{data && data.map(kage => <li key={kage.id}>{kage.name}</li>)}
			</ul>
		</>
	);
}