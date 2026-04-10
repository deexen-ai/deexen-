import fs from 'fs';
import path from 'path';

const colorMap = {
    '#FF6A00': '#2D5B75',
    '#FF7A1A': '#447794',
    '#000000': '#061222',
    '#0a0a0a': '#123249',
    '#050505': '#061222',
    '#111111': '#123249',
    '#111': '#123249',
    '#141414': '#123249',
    '#0f0f0f': '#123249',
    '#0c0c0c': '#061222',
    '#262626': '#1a425f',
    '#1f1f1f': '#1a425f',
    '#a1a1a1': '#9cbacf',
    '#888888': '#9cbacf',
    '#808080': '#6c94ad',
    '#cccccc': '#f0f4f8',
    '#ededed': '#f0f4f8',
    '#ececec': '#f0f4f8'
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

    for (const [key, value] of Object.entries(colorMap)) {
        const regex = new RegExp(key, 'gi');
        content = content.replace(regex, value);
    }
    
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated colors in ${filePath}`);
    }
}

walkDir('./src', replaceColorsInFile);
console.log('Done replacing colors.');
