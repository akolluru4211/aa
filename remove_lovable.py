import os
import glob

search_dir = r"c:\Users\kollu\aa\connect-grow-build\supabase\functions\**\index.ts"

for filepath in glob.glob(search_dir, recursive=True):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if "lovable" in content.lower():
        # Replace Lovable API gateway with official Google Gemini API (OpenAI compatible endpoint)
        content = content.replace("https://ai.gateway.lovable.dev/v1/chat/completions", "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions")
        content = content.replace('Deno.env.get("LOVABLE_API_KEY")', 'Deno.env.get("GEMINI_API_KEY")')
        content = content.replace('LOVABLE_API_KEY', 'GEMINI_API_KEY')
        
        # In Fallback Models array, remove non-Gemini models so it defaults to gemini-2.5-flash
        content = content.replace('"openai/gpt-4o-mini",', '')
        content = content.replace('"openai/gpt-4o",', '')
        content = content.replace('"google/gemini-2.5-flash",', '"gemini-2.5-flash",')
        content = content.replace('"google/gemini-3-flash-preview",', '')
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f"Updated {filepath}")
