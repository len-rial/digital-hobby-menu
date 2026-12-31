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
    punch_image: string;
    punch_goal: number;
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
        "SELECT id, title, details, image, tags, punch_image, punch_goal FROM hobbies ORDER BY id"
    );
    return Promise.all(
        rows.map(async (row) => ({
        ...row,
        imageFile: row.image,
        punchFile: row.punch_image,
        punchImage: await imageUrl(row.punch_image),
        punchGoal: row.punch_goal,
        image: await imageUrl(row.image),
        tags: JSON.parse(row.tags) as Tag[],
    }))
    );
}

export type NewHobby = Pick<Hobby, "title" | "details" | "tags" | "image" | "punchImage" | "punchGoal">;

export async function addHobby(hobby: NewHobby): Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute(
        "INSERT INTO hobbies (title, details, image, tags, punch_image, punch_goal) VALUES ($1, $2, $3, $4, $5, $6)",
        [hobby.title, hobby.details, hobby.image, JSON.stringify(hobby.tags), hobby.punchImage, hobby.punchGoal]
    );
}

async function tryDeletePhoto(filename: string):
Promise<void> {
    try {
        await deletePhoto(filename);
    } catch (err) {
        console.warn("Couldn't delete photo file.", err);
    }
}

export async function deleteHobby(hobby: Hobby):
Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute(
        "DELETE FROM hobbies WHERE id = $1",
        [hobby.id]
    );
    await tryDeletePhoto(hobby.imageFile);
    await tryDeletePhoto(hobby.punchFile);
}

export async function updateHobby(old: Hobby, changes: NewHobby): Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute("UPDATE hobbies SET title = $1, details = $2, image = $3, tags = $4, punch_image = $5, punch_goal = $6 WHERE id = $7", 
        [changes.title, changes.details, changes.image, JSON.stringify(changes.tags), changes.punchImage, changes.punchGoal, old.id]);
    if (changes.image !== old.imageFile) await tryDeletePhoto(old.imageFile);
    if (changes.punchImage !== old.punchFile) await tryDeletePhoto(old.punchFile);
}

export type Punch = { id: number; cardNumber: number; x: number; y: number, punchedAt: string};

export async function getPunches(hobbyId: number):
Promise<Punch[]> {
    const db = await Database.load("sqlite:hobbies.db");
    return db.select<Punch[]>(
        "SELECT id, card_number AS cardNumber, x, y, punched_at AS punchedAt FROM punches WHERE hobby_id = $1 ORDER BY id",
        [hobbyId] 
    );
}

export async function addPunch(hobbyId: number, cardNumber: number, x: number, y: number):
Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute(
        "INSERT INTO punches (hobby_id, card_number, x, y) VALUES ($1, $2, $3, $4)",
        [hobbyId, cardNumber, x, y]
    );
}

export async function deletePunch(id: number):
Promise<void> {
    const db = await Database.load("sqlite:hobbies.db");
    await db.execute("DELETE FROM punches WHERE id = $1", [id]);
}

export type PunchRecord = {hobbyId: number; cardNumber: number; punchedAt: string};

export async function getAllPunches():
Promise<PunchRecord[]> {
    const db = await Database.load("sqlite:hobbies.db");
    return db.select<PunchRecord[]>(
        "SELECT hobby_id AS hobbyId, card_number AS cardNumber, punched_at AS punchedAt FROM punches ORDER BY id"
    );
}
