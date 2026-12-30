import { open } from "@tauri-apps/plugin-dialog";
import { BaseDirectory, copyFile, mkdir, remove } from "@tauri-apps/plugin-fs";

export async function pickPhoto(): Promise<string | null> {
    return open({
        title: "Choose a photo",
        multiple: false,
        directory: false,
        filters: [{ name: "Images", extensions: ["jpg", "jpeg", "png", "webp"]}],
    });
}

export async function savePhoto(path: string): Promise<string> {
    const extension = path.split(".").pop();
    const filename = `${crypto.randomUUID()}.${extension}`;
    await mkdir("images", { baseDir: BaseDirectory.AppData, recursive: true});
    await copyFile(path, `images/${filename}`, {
        toPathBaseDir: BaseDirectory.AppData 
    });
    return filename;
}

export async function deletePhoto(filename: string):
Promise<void> {
    if (!filename || filename.startsWith("builtin:"))
        return;
    await remove(`images/${filename}`, { baseDir: BaseDirectory.AppData });
}