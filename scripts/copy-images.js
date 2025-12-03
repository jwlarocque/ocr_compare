import fs from 'node:fs';
import path from 'node:path';

const DATA_IMG_DIR = path.resolve('data/img');
const STATIC_IMG_DIR = path.resolve('static/images');

if (!fs.existsSync(STATIC_IMG_DIR)) {
    fs.mkdirSync(STATIC_IMG_DIR, { recursive: true });
}

if (fs.existsSync(DATA_IMG_DIR)) {
    const files = fs.readdirSync(DATA_IMG_DIR);
    files.forEach(file => {
        if (file.match(/\.(png|jpg|jpeg|webp)$/i)) {
            fs.copyFileSync(path.join(DATA_IMG_DIR, file), path.join(STATIC_IMG_DIR, file));
            console.log(`Copied ${file} to static/images`);
        }
    });
} else {
    console.log('No data/img directory found');
}
