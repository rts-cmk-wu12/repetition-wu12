"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export default async function deleteKage(prevState, formData) {
	const id = formData.get("id");

	const cookieStore = await cookies();
	const access_token = cookieStore.get("hallojsovs");

	const response = await fetch("http://localhost:4000/kagepersoner/" + id, {
		headers: {
			Authorization: "Bearer " + access_token.value
		},
		method: "DELETE"
	});

	if (response.status !== 200) return {
		success: false,
		errors: ["Noget gik galt på serveren. Prøv igen senere"]
	}

	revalidatePath("http://localhost:3000/dashboard");

	return {
		success: true
	}
}