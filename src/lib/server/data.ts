import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('data');

export interface OCRDocument {
    name: string;
    imagePath: string;
}

export interface OCRModel {
    name: string;
    info?: string;
}

export interface OCRData {
    [modelName: string]: {
        [docName: string]: string;
    };
}

export function getOCRData() {
    const models: OCRModel[] = [];
    const documents: OCRDocument[] = [];
    const ocrData: OCRData = {};

    // Get documents from img directory
    const imgDir = path.join(DATA_DIR, 'img');
    if (fs.existsSync(imgDir)) {
        const files = fs.readdirSync(imgDir);
        files.forEach((file: string) => {
            if (file.match(/\.(png|jpg|jpeg|webp)$/i)) {
                const name = path.parse(file).name;
                documents.push({
                    name,
                    imagePath: `./images/${file}` // Relative path for static build
                });
            }
        });
    }

    // Get models and their data
    const items = fs.readdirSync(DATA_DIR, { withFileTypes: true });
    items.forEach((item: fs.Dirent) => {
        if (item.isDirectory() && item.name !== 'img') {
            const modelName = item.name;
            const modelDir = path.join(DATA_DIR, modelName);

            let info = '';
            const infoPath = path.join(modelDir, 'info.txt');
            if (fs.existsSync(infoPath)) {
                info = fs.readFileSync(infoPath, 'utf-8');
            }

            models.push({ name: modelName, info });
            ocrData[modelName] = {};

            // Read markdown files for this model
            const modelFiles = fs.readdirSync(modelDir);
            modelFiles.forEach((file: string) => {
                if (file.endsWith('.md')) {
                    const docName = path.parse(file).name;
                    const content = fs.readFileSync(path.join(modelDir, file), 'utf-8');
                    ocrData[modelName][docName] = content;
                }
            });
        }
    });

    return {
        models,
        documents,
        ocrData
    };
}
