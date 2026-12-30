import { useState } from "react";
import HobbyDialog from "./HobbyDialog";

export default function AddHobbyCard({ onSaved }: { onSaved: () =>
void }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <button type="button" className="hobby-card add-card" onClick={() => setOpen(true)}>
                <span className="add-card-plus"
                aria-hidden="true">+</span>
                Add a hobby
            </button>
            {open && <HobbyDialog onClose={() => setOpen(false)} onSaved={onSaved} />}
        </>
    );
}
