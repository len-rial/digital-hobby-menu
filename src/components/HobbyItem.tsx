import { useState } from "react";
import { type Hobby } from '../hobbies';
import { TAGS } from "../tags";

export default function HobbyItem({title, image, details, tags}: Hobby) {
    return (
        <div className = 'hobby-card'>
            <img src = {image} className = 'hobby-card-image'></img>
            <p style = {{fontFamily: "IM Fell English SC", textTransform: 'uppercase', color: '#0f0f0d'}}>{title}</p>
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