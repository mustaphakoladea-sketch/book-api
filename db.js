import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { readFile, writeFile } from 'fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));

const dbpath = join(__dirname, "posts.json")

export async function readposts() {
    const postsData = await readFile(dbpath, 'utf8');
    return JSON.parse(postsData)
}

export async function writeposts(posts) {
    await writeFile(dbpath, JSON.stringify(posts, null, 2));
}