import { useState } from "react";
import { dayKey, daysInYear } from "../stats"

function level(count: number): number {
    if (count <= 0) return 0;
    if (count <= 1) return 1;
    if (count <= 3) return 2;
    if (count <= 5) return 3;
    return 4;
}

export default function YearCalendar({ counts }: {
    counts: Map<string, number>}) {
     
        const [year, setYear] = useState(new Date().getFullYear());
        const [hovered, setHovered] = useState<Date | null>(null);
        const days = daysInYear(year);
        const offset = days[0].getDay();
        const active = days.filter((day) => counts.has(dayKey(day))).length;

        return (
            <div className="stats-panel">
                <div className="calendar-header">
                    <button type="button" aria-label={`previous ${year}`} onClick={() => setYear(year - 1)}>Back Year</button>
                    <strong>{year}</strong>
                    <button type="button" aria-label={`next ${year}`} onClick={() => setYear(year + 1)}>Forward Year</button>
                </div>

                <div className="calendar" onMouseLeave={() => setHovered(null)}>
                    {days.map((day, i) => {
                        const column = Math.floor((i + offset) / 7) + 1;

                        return (
                            <span
                                key={dayKey(day)}
                                className={`day level-${level(counts.get(dayKey(day)) ?? 0)}`}
                                style={{ gridColumn: column, gridRow: day.getDay() + 2 }}
                                onMouseEnter={() => setHovered(day)}
                                />
                        );
                    })}
                    {days.map((day, i) => day.getDate() === 1 && (
                        <span
                            key={day.getMonth()}
                            className="month"
                            style={{ gridColumn: `${Math.floor((i + offset) / 7) + 1} / span 4`, gridRow: 1 }}
                            >
                                {day.toLocaleDateString(undefined, { month: "short"})}                                
                            </span>
                    ))}
                </div>
                <div className="calendar-footer">
                    <span>
                        {hovered ? `${hovered.toLocaleDateString()}: ${counts.get(dayKey(hovered)) ?? 0} punches` : `${active} active days in ${year}`}
                    </span>
                    <span className="calendar-key">
                        Less {[0, 1, 2, 3, 4].map((n) => <span key={n} className={`day level-${n}`} />)}
                        More
                    </span>
                </div>
            </div>
        );
    }