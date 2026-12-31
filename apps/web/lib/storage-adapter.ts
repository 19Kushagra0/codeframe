import fs from 'node:fs/promises';
import path from 'node:path';
import type { SnippetDTO } from '@codeframe/shared';

// Blueprint (contract) that any storage system must follow (local JSON file today, real DB later)
export interface StorageAdapter {
  listSnippets(videoId?: string): Promise<SnippetDTO[]>;
  saveSnippet(snippet: SnippetDTO): Promise<SnippetDTO>;
}

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'snippets.json');

// Reads and saves snippet cards into a plain JSON file at apps/web/.data/snippets.json
export class LocalJsonStorageAdapter implements StorageAdapter {
  private async readSnippetsFile(): Promise<SnippetDTO[]> {
    try {
      const rawText = await fs.readFile(DATA_FILE, 'utf8');
      const parsed = JSON.parse(rawText);

      if (Array.isArray(parsed)) {
        return parsed as SnippetDTO[];
      }

      return [];
    } catch {
      // First run before .data/snippets.json exists yet — start cleanly with an empty list
      return [];
    }
  }

  async listSnippets(videoId?: string): Promise<SnippetDTO[]> {
    const allSnippets = await this.readSnippetsFile();

    if (videoId) {
      return allSnippets.filter((snippet) => snippet.videoId === videoId);
    }

    return allSnippets;
  }

  async saveSnippet(snippet: SnippetDTO): Promise<SnippetDTO> {
    // [YOUR TURN] Save `snippet` to apps/web/.data/snippets.json right above `return snippet;`:
    // 1. Read existing list: const existing = await this.readSnippetsFile();
    // 2. Put newest card first: const nextSnippets = [snippet, ...existing];
    // 3. Make sure .data folder exists: await fs.mkdir(DATA_DIR, { recursive: true });
    // 4. Write formatted JSON to file: await fs.writeFile(DATA_FILE, JSON.stringify(nextSnippets, null, 2), 'utf8');
    // 5. Log in terminal: console.log('[CodeFrame Storage] Saved snippet:', snippet.id, 'Total:', nextSnippets.length);

    return snippet;
  }
}

// Create one shared instance (`new`) so API routes can call storageAdapter.listSnippets() / saveSnippet()
export const storageAdapter: StorageAdapter = new LocalJsonStorageAdapter();
