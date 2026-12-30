import {useState} from "react";
import {addHobby} from "../db";
import {TAGS, type Tag} from "../tags";
import {pickPhoto, savePhoto} from "../photos";
import { convertFileSrc } from "@tauri-apps/api/core";

export default function HobbyForm({ onSaved }: { onSaved: () => void }) {
    const [title, setTitle] = useState("");
    const [details, setDetails] = useState("");
    const [tags, setTags] = useState<Tag[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [photo, setPhoto] = useState<string | null>(null);

    function toggleTag(tag: Tag) {
        setTags(tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag]);
    }

    async function choosePhoto() {
        try {
            const path = await pickPhoto();
            if (path) setPhoto(path);
        } catch (err) {
            setError(String(err));
        }
    }

    async function save() {
        if (!title.trim()) return;
        try {
            const image = photo ? await savePhoto(photo) : "";
            await addHobby({ title: title.trim(), details: details.trim(), tags, image });
            setTitle("");
            setDetails("");
            setTags([]);
            setError(null);
            onSaved();
        } catch (err) {
            setError(String(err));
        }
    }

    return (
        <form className="hobby-form" onSubmit={(e) => {e.preventDefault(); save(); }}>
            <label>
                Title
                <input value={title} onChange={(e) => setTitle(e.target.value)} required/>
            </label>
            <label>
                Details
                <input value={details} onChange={(e) => setDetails(e.target.value)} />
            </label>
            
            {(Object.keys(TAGS) as Tag[]).map((tag) => (
                <label key={tag}>
                    <input type="checkbox" checked={tags.includes(tag)} onChange={() =>
                        toggleTag(tag)} />
                        {tag}
                </label>
            ))}
            <button type="button" onClick={choosePhoto}>Choose a photo!</button>
            {photo && <img src={convertFileSrc(photo)} alt="preview" className= "photo-preview"/>}
            <button type="submit">Add a hobby</button>
            {error && <p>Couldn't save: {error}</p>}
        </form>
    );
}