import fs from 'fs';
import path from 'path';

const map = {
    '255,106,0': '45,91,117'
};

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

function replaceColorsInFile(filePath) {
    if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    for (const [key, value] of Object.entries(map)) {
        const regex = new RegExp(key, 'gi');
        content = content.replace(regex, value);
    }
    
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated rgba colors in ${filePath}`);
    }
}

walkDir('./src', replaceColorsInFile);
console.log('Done replacing rgba colors.');
