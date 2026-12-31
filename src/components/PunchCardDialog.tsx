import { useEffect, useRef, useState, type MouseEvent } from "react";
import { addPunch, deletePunch, getPunches, type Punch } from "../db";
import type { Hobby } from "../hobbies";
import { parseUtc } from "../stats";

type Props = { hobby: Hobby; onClose: () => void; onEdit: () => void };

function formatDate(utc: string) {
    return parseUtc(utc).toLocaleDateString();
}

export default function PunchCardDialog({ hobby, onClose, onEdit }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [punches, setPunches] = useState<Punch[] | null>(null);
    const [cardNumber, setCardNumber] = useState(1);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        dialogRef.current?.showModal();
        getPunches(hobby.id)
            .then((saved) => {
                setPunches(saved);
                setCardNumber(saved.at(-1)?.cardNumber ?? 1);
            })
            .catch((err) => setError(String(err)));
    }, [hobby.id]);

    const current = punches?.filter((p) => p.cardNumber === cardNumber) ?? [];
    const lastPunch = current.at(-1);
    const full = current.length >= hobby.punchGoal;
    const finished = cardNumber - 1 + (full ? 1: 0);
    const completed = Array.from({ length: finished }, (_, i) =>
        punches?.filter((p) => p.cardNumber === i + 1).at(-1));

    async function change(action: () => Promise<void>) {
        try {
            await action();
            setPunches(await getPunches(hobby.id));
        } catch (err) {
            setError(String(err));
        }
    }

    function handlePunch(e: MouseEvent<HTMLDivElement>) {
        if (!punches || full) return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - box.left) / box.width) * 100;
        const y = ((e.clientY - box.top) / box.height) * 100;
        change(() => addPunch(hobby.id, cardNumber, x, y));
    }

    return (
        <dialog
            ref={dialogRef}
            className="hobby-dialog punch-dialog"
            aria-label={`${hobby.title} punch card`}
            onClose={onClose}
        >
            {hobby.punchImage ? (
                <>
                <div className="punch-area"
                onClick={handlePunch}>
                    <img src={hobby.punchImage} alt={`${hobby.title} punch card`} />
                    {current.map((p) => (
                        <span key={p.id} className="punch" style={{left: `${p.x}%`, top: `${p.y}%` }} />
                    ))}
                    </div>
                    <p>Card {cardNumber}: {current.length} of {hobby.punchGoal}</p>
                    {finished > 0 && (
                        <>
                        <p>Cards finished: {finished}</p>
                        <ul>
                            {completed.map((p) => p && (
                                <li key={p.id}>Card {p.cardNumber}:
                                {formatDate(p.punchedAt)}</li>
                                ))}
                        </ul>
                        </>
                        )}
                    {full && (
                        <button type="button" onClick={() => setCardNumber(cardNumber + 1)}>
                            Card full! Start a new one.
                        </button>
                        )}
                        {lastPunch && (
                        <button type="button" onClick={() => change(() => deletePunch(lastPunch.id))}>
                            Undo last click
                        </button>
                        )}
                        </>
                        ) : (
                            <>
                            <p>{hobby.title} doesn't have a punch card yet.</p>
                            <button type="button" onClick={onEdit}>Add a punch card</button>
                            </>
                        )}
                        <button type="button" onClick={() => dialogRef.current?.close()}>Close</button>
                        {error && <p>Something went wrong: {error}</p>}
                        </dialog>
    );
}