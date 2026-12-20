import { useState } from "react";
import hobbyImg from "../assets/coffee_cup.jpg" ;

export default function HobbyItem({title}: {title: string}) {
    const [open, setOpen] = useState(false);
    return (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <img src = {hobbyImg}
                style={{ width: '80%', height: 'auto'}}></img>
            <button onClick = {() =>setOpen(!open)}>{title}</button>
            <p className = "pill">social</p>
            {open && (
                <div>
                    <p>Details of hobby</p>
                </div>
                )}
        </div>
    )
}