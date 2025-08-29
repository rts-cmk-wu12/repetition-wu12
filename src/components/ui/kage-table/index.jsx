"use client";

import Link from "next/link";
import { FaPen, FaTrash } from "react-icons/fa";
import "./kage-table.scss";
import { useActionState, useEffect, useReducer } from "react";
import deleteKage from "@/actions/delete-kage";
import updateKageperson from "@/actions/update-kageperson";

function reducer(state, action) {
	switch (action.type) {
		case "showDeleteModal":
			return {
				...state,
				whichForm: "delete",
				showModal: true,
				currentKage: action.currentKage
			}
		case "showUpdateModal":
			return {
				...state,
				whichForm: "update",
				showModal: true,
				currentKage: action.currentKage
			}
		case "hideModal":
			return {
				...state,
				showModal: false,
				currentKage: null
			}
	}
}

export default function KageTable({ kagepersoner }) {
	const [formState, formAction, isPending] = useActionState(deleteKage, null);
	const [updateFormState, updateFormAction] = useActionState(updateKageperson, null);
	const [state, dispatch] = useReducer(reducer, {
		showModal: false,
		currenctKage: null,
		whichForm: "delete"
	});

	useEffect(function () {
		if (!formState) return;

		if (formState.success) dispatch({ type: "hideModal" });
	}, [formState]);

	useEffect(function () {
		if (!updateFormState) return;

		if (updateFormState.success) dispatch({ type: "hideModal" });
	}, [updateFormState]);

	return (
		<>
			<table>
				<thead>
					<tr>
						<th>Navn</th>
						<th>Valg</th>
					</tr>
				</thead>
				<tbody>
					{kagepersoner.map(kageperson => (
						<tr key={kageperson.id}>
							<td>{kageperson.name}</td>
							<td>
								<button type="button" onClick={() => dispatch({ type: "showDeleteModal", currentKage: kageperson })}><FaTrash /></button>
								{/* <button type="button" onClick={() => dispatch({ type: "showUpdateModal", currentKage: kageperson })}><FaPen /></button> */}
								<Link href={`/dashboard/update/${kageperson.id}`}><FaPen /></Link>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			{state.showModal && state.whichForm === "delete" ? (
				<div className="overlay">
					<form className="confirmDeleteModal" action={formAction}>
						<span className="confirmDeleteModal__heading">Bekræft sletning</span>
						<p>Er du sikker på du vil slette "{state.currentKage?.name}"? Denne handling kan ikke gøres om.</p>
						<button type="button" onClick={() => { dispatch({ type: "hideModal" }) }}>Annuller</button>
						<input type="hidden" name="id" value={state.currentKage?.id} readOnly />
						<button type="submit">Ja</button>
					</form>
				</div>
			) : null}
			{state.showModal && state.whichForm === "update" ? (
				<div className="overlay">
					<form className="confirmDeleteModal" action={updateFormAction}>
						<span className="confirmDeleteModal__heading">Rediger kageperson</span>
						<div>
							<label>
								<span>Navn</span>
								<input type="text" name="name" defaultValue={state.currentKage?.name} />

							</label>
						</div>
						<div>
							<label>
								<span>Dej</span>
								<input type="text" name="dough" defaultValue={state.currentKage?.dough} />
							</label>
						</div>
						<div>
							<label>
								<span>Glasur</span>
								<input type="text" name="topping" defaultValue={state.currentKage?.topping} />
							</label>
						</div>
						<div>
							<label>
								<span>Pris</span>
								<input type="number" name="price" defaultValue={state.currentKage?.price} />
							</label>
						</div>
						<input type="hidden" name="id" value={state.currentKage?.id} readOnly />
						<input type="hidden" name="slug" value={state.currentKage?.slug} readOnly />
						<button type="button" onClick={() => { dispatch({ type: "hideModal" }) }}>Annuller</button>
						<button type="submit">Gem</button>
					</form>
				</div>
			) : null}
		</>
	);
}