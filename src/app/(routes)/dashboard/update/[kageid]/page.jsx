import UpdateForm from "@/components/ui/update-form";

export default async function UpdateKagePage({ params }) {
	const { kageid } = await params;

	const response = await fetch("http://localhost:4000/kagepersoner/" + kageid);
	const json = await response.json()

	return (
		<>
			<h2>Rediger {json.name}</h2>
			<UpdateForm kageperson={json} />
		</>
	);
}