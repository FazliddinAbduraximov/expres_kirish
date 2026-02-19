import fs from 'node:fs/promises';
import { join } from 'node:path';

const filePath = join(process.cwd(), "data.json");

export async function read() {
    try {
        const data = await fs.readFile(filePath, "utf8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

export async function write(newData) {
    try {
        await fs.writeFile(filePath, JSON.stringify(newData, null, 2));
        return true;
    } catch (error) {
        console.error('Faylga yozishda xato yuz berdi:', error);
        return error.message;
    }
}