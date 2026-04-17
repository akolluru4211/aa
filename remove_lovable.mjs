import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const functionsDir = path.join(__dirname, 'supabase', 'functions');

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (file === 'index.ts') {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      if (content.toLowerCase().includes('lovable') || content.includes('ai.gateway.lovable.dev')) {
        content = content.replace(/https:\/\/ai\.gateway\.lovable\.dev\/v1\/chat\/completions/g, 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions');
        content = content.replace(/Deno\.env\.get\("LOVABLE_API_KEY"\)/g, 'Deno.env.get("GEMINI_API_KEY")');
        content = content.replace(/LOVABLE_API_KEY/g, 'GEMINI_API_KEY');
        
        // Fix up fallback models
        content = content.replace(/"openai\/gpt-4o-mini",\s*/g, '');
        content = content.replace(/"openai\/gpt-4o",\s*/g, '');
        content = content.replace(/"google\/gemini-2\.5-flash",\s*/g, '"gemini-2.5-flash",\n');
        content = content.replace(/"google\/gemini-3-flash-preview",?\s*/g, '');
        
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory(functionsDir);
console.log("Replacement complete.");
