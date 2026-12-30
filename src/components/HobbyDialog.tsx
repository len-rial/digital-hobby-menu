import { useEffect, useRef } from "react";
import type { Hobby } from "../hobbies";
import HobbyForm from "./HobbyForm";

type Props = { hobby?: Hobby; onClose: () => void; onSaved: () => void };

export default function HobbyDialog({ hobby, onClose, onSaved }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        dialogRef.current?.showModal();
    }, []);

    function handleSaved() {
        dialogRef.current?.close();
        onSaved();
    }

    return (
        <dialog
            ref={dialogRef}
            className="hobby-dialog"
            aria-label={hobby ? "Edit hobby" : "Add a hobby"}
            onClose={onClose}
        >
            <HobbyForm hobby={hobby} onSaved={handleSaved} />
            <button type="button" onClick={() => dialogRef.current?.close()}>Cancel</button>
        </dialog>
    );
}