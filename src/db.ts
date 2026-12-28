import Database from "@tauri-apps/plugin-sql";
import { builtinImages, type Hobby } from "./hobbies";
import type { Tag } from "./tags";

type HobbyRow = {
    id: number;
    title: string;
    details: string;
    image: string;
    tags: string;
};

export async function getHobbies(): Promise<Hobby[]> {
    const db = await Database.load("sqlite:hobbies.db");
    const rows = await db.select<HobbyRow[]>(
        "SELECT id, title, details, image, tags FROM hobbies ORDER BY id"
    );
    return rows.map((row) => ({
        ...row,
        image: builtinImages[row.image],
        tags: JSON.parse(row.tags) as Tag[],
    }));
}

export type NewHobby = Pick<Hobby, "title" | "details" | "tags">;

export async function addHobby(hobby: NewHobby): Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute(
        "INSERT INTO hobbies (title, details, image, tags) VALUES ($1, $2, $3, $4)",
        [hobby.title, hobby.details, "", JSON.stringify(hobby.tags)]
    );
}