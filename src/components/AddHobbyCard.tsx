import { useRef, useState } from "react";
import HobbyForm from "./HobbyForm";

export default function AddHobbyCard({ onSaved }: { onSaved: () =>
    void }) {
        const dialogRef = useRef<HTMLDialogElement>(null);
        const [formKey, setFormKey] = useState(0);
    

    function handleSaved() {
        dialogRef.current?.close();
        onSaved();
    }

    return (
        <>
        <button
            type="button"
            className="hobby-card add-card"
            onClick={() => dialogRef.current?.showModal()}
            >
                <span className="add-card-plus" aria-hidden="true">+</span>
                Add a hobby
            </button>
            
            <dialog ref={dialogRef} className="hobby-dialog"
            aria-label="Add the hobby to the list"
            onClose={() => setFormKey(formKey + 1)}>
                <HobbyForm key = {formKey} onSaved={handleSaved} />
                <button
                    type="button"
                    onClick={() => dialogRef.current?.close()}>Cancel</button>
            </dialog>
            </>
    );
}