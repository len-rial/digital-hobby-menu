import {useState} from "react";
import { addHobby, updateHobby } from "../db";
import type { Hobby } from "../hobbies";
import {TAGS, type Tag} from "../tags";
import {pickPhoto, savePhoto} from "../photos";
import { convertFileSrc } from "@tauri-apps/api/core";

type Props = { hobby?: Hobby; onSaved: () => void };

export default function HobbyForm({ hobby, onSaved }: Props) {
    const [title, setTitle] = useState(hobby?.title ?? "");
    const [details, setDetails] = useState(hobby?.details ?? "");
    const [tags, setTags] = useState<Tag[]>(hobby?.tags ?? []);
    const [error, setError] = useState<string | null>(null);
    const [photo, setPhoto] = useState<string | null>(null);
    const [punchPhoto, setPunchPhoto] = useState<string | null>(null);
    const [goal, setGoal] = useState(String(hobby?.punchGoal ?? 8));

    function toggleTag(tag: Tag) {
        setTags(tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag]);
    }

    async function choosePhoto(setPath: (path: string) => void) {
        try {
            const path = await pickPhoto();
            if (path) setPath(path);
        } catch (err) {
            setError(String(err));
        }
    }

    async function save() {
        if (!title.trim()) return;
        try {
            const image = photo ? await savePhoto(photo) : hobby?.imageFile ?? "";
            const punchImage = punchPhoto ? await savePhoto(punchPhoto) : hobby?.punchFile ?? "";
            
            const values = {title: title.trim(), 
                details: details.trim(), 
                tags, 
                image,
                punchImage,
                punchGoal: Number(goal) };
            if (hobby) await updateHobby(hobby, values);
            else await addHobby(values);
            onSaved();
        } catch (err) {
            setError(String(err));
        }
    }

    const preview = photo ? convertFileSrc(photo) : hobby?.image;
    const punchPreview = punchPhoto ? convertFileSrc(punchPhoto) : hobby?.punchImage;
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
            <button type="button" onClick={() => choosePhoto(setPhoto)}>Choose a photo</button>
            {preview && <img src={preview} alt="punch card preview" className= "photo-preview"/>}            
            <button type="button" onClick={() => choosePhoto(setPunchPhoto)}>Choose a punch card</button>
            {punchPreview && <img src={punchPreview} alt="preview" className= "photo-preview"/>}
            <label>Punches to fill a card 
                <input type="number" min={1} value = {goal} onChange={(e) => setGoal(e.target.value)} required />
            </label>
            <button type="submit">{hobby ? "Save changes" : "Add a hobby"}</button>
            {error && <p>Couldn't save: {error}</p>}
        </form>
    );
}