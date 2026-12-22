import { useState } from "react";
import { type Hobby } from '../hobbies';
import { TAGS } from "../tags";

export default function HobbyItem({title, image, details, tags}: Hobby) {
    const [open, setOpen] = useState(false);
    return (
        <div className = 'hobby-card'>
            <img src = {image} className = 'hobby-card-image'></img>
                {open && (
                <div>
                    <p>{details}</p>
                </div>
                )}
            <button onClick = {() =>setOpen(!open)}>{title}</button>
            <div className = "tags">{tags.map((tag) => (
                <p key={tag} className = {`pill ${TAGS[tag].color}`}>{tag}</p>
                ))}
            </div>
            
        </div>
    )
}