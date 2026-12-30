import { type Hobby } from '../hobbies';
import { TAGS } from "../tags";
import { confirm } from "@tauri-apps/plugin-dialog";
import { Trash2 } from "lucide-react";
import { deleteHobby } from "../db";

type Props = Hobby & { onChanged: () => void };

export default function HobbyItem({id, title, image, imageFile, tags, onChanged}: Props) {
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
        <div className = 'hobby-card'>
            {image
            ? <img src={image} className="hobby-card-image" />
            : <div className="hobby-card-image" />}
            <p style = {{fontFamily: "IM Fell English SC", textTransform: 'uppercase', color: '#0f0f0d'}}>{title}</p>
            <button type="button" onClick={handleDelete} aria-label={`Delete ${title}`}>
                <Trash2 size={16} />
            </button>
            <div className = "tags">{tags.map((tag) => (
                <span key={tag} className = {`tag-dot ${TAGS[tag].color}`}
                tabIndex={0} role = "img" aria-label={tag}>
                    <span className = "tag-tooltip">{tag}</span>
                </span>
                ))}
            </div>
        </div>
    )
}