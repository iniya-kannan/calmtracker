
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'server', 'gemini-ai.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Replace all instances of model.generateContent with the proper initialization
content = content.replace(
  /const result = await model\.generateContent\(/g,
  'const { model: geminiModel } = initializeGemini();\n        const result = await geminiModel.generateContent('
);

fs.writeFileSync(filePath, content);
console.log('Fixed all model.generateContent calls');
