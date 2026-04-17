import fs from 'fs';
import path from 'path';

function findFiles(dir, filter) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(findFiles(fullPath, filter));
    } else if (filter(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

const functionsDir = path.join(process.cwd(), 'supabase', 'functions');
const files = findFiles(functionsDir, f => f.endsWith('index.ts'));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;
  
  content = content.replace(/"openai\/gpt-5-mini",?\s*/g, '');
  content = content.replace(/"openai\/gpt-4o-mini",?\s*/g, '');
  content = content.replace(/"openai\/gpt-4o",?\s*/g, '');
  content = content.replace(/"google\/gemini-[^"]+",?\s*/g, '');
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated models in ${file}`);
  }
}
console.log("Cleanup complete!");
