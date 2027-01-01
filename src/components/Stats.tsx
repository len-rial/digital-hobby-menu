import { useEffect, useState } from "react";
import { getAllPunches, type PunchRecord } from "../db";
import type { Hobby } from "../hobbies";
import { countByDay, currentStreak, finishedCards } from "../stats";
import YearCalendar from "./YearCalendar";


export default function Stats({ hobbies }: { hobbies: Hobby[] }) {
    const [punches, setPunches] = useState<PunchRecord[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getAllPunches().then(setPunches).catch((err) => setError(String(err)));
    }, []);

    const days = countByDay(punches);

    return (
        <div className="stats">
            {error && <p>Couldn't load your stats: {error}</p>}
            <YearCalendar counts={days}/>
            <p>Streak: {currentStreak(days)}</p>
            <p>Active days: {days.size}</p>
            {hobbies.map((hobby) => (
                <p key={hobby.id}>{hobby.title}:
                {finishedCards(punches.filter((p) => p.hobbyId === hobby.id), hobby.punchGoal)}
                </p>
            ))}
        </div>
    );
}