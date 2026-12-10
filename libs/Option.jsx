import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export function KonfigurasiSitus(){
    const filePath = path.join(process.cwd(), 'config', 'sites.md');
    if (!fs.existsSync(filePath)) {
        return {};
    }

    const fileContents = fs.readFileSync(filePath, 'utf8');
    const matterResult = matter(fileContents);
    return matterResult.data;
}