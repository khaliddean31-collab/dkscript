#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { transpile } from './transpiler.mjs';
import { fileURLToPath } from 'url';

/**
 * DKSCRIPT ENGINE
 * Created by: Dean Khalid
 */

// Resolving __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
    const args = process.argv.slice(2);
    let command = 'run';
    let input = '';

    // Advanced Branding Banner
    console.log(`\x1b[36m%s\x1b[0m`, `
╔══════════════════════════════════════════════╗
║                DKSCRIPT ENGINE               ║
║            Created by: Dean Khalid           ║
╚══════════════════════════════════════════════╝
    `);

    if (args[0] === 'run' || args[0] === 'build') {
        command = args[0];
        input = args[1];
    } else {
        input = args[0];
    }

    if (!input) {
        console.log(`
DkScript Engine - Created by Dean Khalid
Usage: 
  dkscript <file>        - Jalankan kode DkScript
  dkscript run <file>    - Menjalankan kode DkScript
  dkscript build <file>  - Mengubah ke file .js
`);
        process.exit(1);
    }

    // Smart file resolution: handle 'index' or 'index.dk'
    let filename = input;
    if (!filename.endsWith('.dk')) {
        filename += '.dk';
    }

    const absolutePath = path.isAbsolute(filename) ? filename : path.join(process.cwd(), filename);
    
    if (!fs.existsSync(absolutePath)) {
        console.error(`Error: File tidak ditemukan: ${filename}`);
        process.exit(1);
    }
    
    const dkContent = fs.readFileSync(absolutePath, 'utf-8');
    const header = `/**\n * DkScript Runtime\n * Created by: Dean Khalid\n */\n\n`;
    const jsContent = header + transpile(dkContent);
    
    if (command === 'build') {
        const outPath = absolutePath.replace(/\.dk$/, '') + '.js';
        fs.writeFileSync(outPath, jsContent);
        console.log(`\x1b[32mBuild Berhasil!\x1b[0m Output: ${path.basename(outPath)}`);
    } else {
        const tempFile = path.join(process.cwd(), `.temp_${path.basename(filename)}.mjs`);
        try {
            fs.writeFileSync(tempFile, jsContent);
            execSync(`node ${tempFile}`, { stdio: 'inherit', encoding: 'utf-8' });
        } catch (error) {
            process.exit(1);
        } finally {
            if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
        }
    }
}

main();
