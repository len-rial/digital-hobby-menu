import { type Hobby } from '../hobbies';
import { TAGS } from "../tags";
import { confirm } from "@tauri-apps/plugin-dialog";
import { Trash2, Pencil } from "lucide-react";
import { deleteHobby } from "../db";
import {useState } from "react";
import HobbyDialog from "./HobbyDialog";

type Props = Hobby & { onChanged: () => void };

export default function HobbyItem({onChanged, ...hobby }: Props) {
    const {id, title, image, imageFile, tags } = hobby;
    const [editing, setEditing] = useState(false);

    async function handleDelete() {
        try {
            const yes = await confirm(`Delete "${title}"? This can't be undone!`, {
                title: "Delete hobby",
                kind: "warning",
                okLabel: "Delete",
            });
            if (!yes) return;
            await deleteHobby({ id, imageFile });
            onChanged();
        } catch (err) {
            console.error("Couldn't delete hobby: ", err);
        }
    }

    return (
        <>
        <div className = 'hobby-card'>
            {image
            ? <img src={image} className="hobby-card-image" />
            : <div className="hobby-card-image" />}
            <p style = {{fontFamily: "IM Fell English SC", textTransform: 'uppercase', color: '#0f0f0d'}}>{title}</p>
            <div className="card-actions">
                <button type="button" onClick={handleDelete} aria-label={`Delete ${title}`}>
                    <Trash2 size={16} />
                </button>
                <button type="button" onClick={() => setEditing(true)} aria-label={`Edit ${title}`}>
                    <Pencil size={16} />
                </button>
            </div>
            <div className = "tags">{tags.map((tag) => (
                <span key={tag} className = {`tag-dot ${TAGS[tag].color}`}
                tabIndex={0} role = "img" aria-label={tag}>
                    <span className = "tag-tooltip">{tag}</span>
                </span>
                ))}
            </div>
        </div>
        {editing && <HobbyDialog hobby = {hobby} onSaved={onChanged} onClose = {() => setEditing(false)}/>}
        </>        
    )
}