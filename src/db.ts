import Database from "@tauri-apps/plugin-sql";
import { builtinImages, type Hobby } from "./hobbies";
import { convertFileSrc } from "@tauri-apps/api/core";
import { appDataDir, join } from "@tauri-apps/api/path";
import type { Tag } from "./tags";
import { deletePhoto } from "./photos";

type HobbyRow = {
    id: number;
    title: string;
    details: string;
    image: string;
    tags: string;
};

async function imageUrl(image: string):
Promise<string> {
    if (!image) return "";
    if (image.startsWith("builtin:")) return builtinImages[image];
    return convertFileSrc(await join(await appDataDir(),
        "images", image));
}

export async function getHobbies(): Promise<Hobby[]> {
    const db = await Database.load("sqlite:hobbies.db");
    const rows = await db.select<HobbyRow[]>(
        "SELECT id, title, details, image, tags FROM hobbies ORDER BY id"
    );
    return Promise.all(
        rows.map(async (row) => ({
        ...row,
        imageFile: row.image,
        image: await imageUrl(row.image),
        tags: JSON.parse(row.tags) as Tag[],
    }))
    );
}

export type NewHobby = Pick<Hobby, "title" | "details" | "tags" | "image">;

export async function addHobby(hobby: NewHobby): Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute(
        "INSERT INTO hobbies (title, details, image, tags) VALUES ($1, $2, $3, $4)",
        [hobby.title, hobby.details, hobby.image, JSON.stringify(hobby.tags)]
    );
}

export async function deleteHobby(hobby: Pick<Hobby, "id" | "imageFile">):
Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute(
        "DELETE FROM hobbies WHERE id = $1",
        [hobby.id]
    );
    try {
        await deletePhoto(hobby.imageFile);
    } catch (err) {
        console.warn("Couldn't delete the photo file!", err);
    }
}

export async function updateHobby(old: Hobby, changes: NewHobby): Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute("UPDATE hobbies SET title = $1, details = $2, image = $3, tags = $4 WHERE id = $5", 
        [changes.title, changes.details, changes.image, JSON.stringify(changes.tags), old.id]);
    if (changes.image === old.imageFile) return;
    try {
        await deletePhoto(old.imageFile);
    } catch (err) {
        console.warn("Couldn't delete old photo file.", err);
    }
}