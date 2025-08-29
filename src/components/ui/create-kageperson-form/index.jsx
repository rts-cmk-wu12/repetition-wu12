"use client";

import createKageperson from "@/actions/create-kageperson";
import { useActionState, useEffect, useState } from "react";

export default function CreateKagepersonForm() {
	const [formState, formAction, isPending] = useActionState(createKageperson)
	const [slug, setSlug] = useState("");

	useEffect(function () {
		console.log(formState);
	}, [formState]);

	function slugGenerator(event) {
		const form = event.target.form;
		const name = form.name.value;
		const dough = form.dough.value;

		setSlug(`${dough}-${name}`.toLowerCase().replaceAll(" ", "-"));
	}

	return (
		<form action={formAction}>
			<div>
				<label>
					<span>Navn</span>
					<input type="text" name="name" onChange={slugGenerator} defaultValue={formState?.data?.name} />
					<input type="text" name="slug" readOnly value={slug} />
				</label>
			</div>
			<div>
				<label>
					<span>Dej</span>
					<input type="text" name="dough" onChange={slugGenerator} defaultValue={formState?.data?.dough} />
				</label>
			</div>
			<div>
				<label>
					<span>Glasur</span>
					<input type="text" name="topping" defaultValue={formState?.data?.topping} />
				</label>
			</div>
			<div>
				<label>
					<span>Pris</span>
					<input type="text" name="price" defaultValue={formState?.data?.price} />
				</label>
			</div>
			<button type="submit">Opret</button>
		</form>
	);
}