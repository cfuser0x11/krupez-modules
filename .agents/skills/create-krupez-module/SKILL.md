---
name: create-krupez-module
description: Create a new platform media extractor module for Krupez Bot inside krupez-modules (src/apps/). Use when adding support for a new website/platform, implementing AppModule, or updating an existing extractor.
---

# Creating a Krupez Bot Module

Modules in `src/apps/` are dynamically discovered at runtime by `src/apps/index.ts` (`loadApps()`). No manual registration in core files (`handler.ts`, `inline.ts`, `index.ts`) is required.

## Rules & Conventions

1. **File placement:** Create `<platform>.ts` in the root of `krupez-modules` (`src/apps/<platform>.ts`). Helper files that are NOT modules must start with `_` (e.g. `_utils.ts`) so `loadApps()` skips them.
2. **Async-only:** Never use `execFileSync` or blocking `fs.*Sync` for heavy I/O (video conversion, ffprobe). Use `streamToFile` from `./_utils` and `promisify(execFile)`.
3. **Ensure `outputDir` exists:** Call `if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });` before writing any file.
4. **Safe streaming:** Always use `streamToFile(url, filePath, headers, timeout)` from `./_utils` instead of raw `res.data.pipe(writer)` so HTTP stream errors are caught and never hang the handler.
5. **Fallback to `yt-dlp`:** If direct API/HTML scraping fails, fall back to `downloadVideo` or `downloadMedia` from `../engine` when supported by `yt-dlp`.
6. **Pass options through:** Forward `options?.onProgress` and `options?.videoQuality` to `downloadVideo`, or `options?.quality` / `options?.format` to `downloadMedia`.

## Module Template

```typescript
import * as fs from 'fs';
import * as path from 'path';
import { AppModule, AppDownloadResult } from './index';
import { downloadVideo } from '../engine';
import { streamToFile } from './_utils';

export async function downloadExample(
  url: string,
  outputDir: string,
  options?: { quality?: string; videoQuality?: string; onProgress?: (status: string) => void }
): Promise<AppDownloadResult> {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const cleanUrl = url.trim();

  // 1. Optional: fast direct API / HTML extraction using streamToFile(...)
  // const filePath = path.join(outputDir, `example_${Date.now()}.mp4`);
  // await streamToFile(directUrl, filePath, { 'User-Agent': '...' }, 20000);
  // if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
  //   return { isVideo: true, localPath: filePath, title: '...' };
  // }

  // 2. Fallback to yt-dlp
  const dlPath = await downloadVideo({
    url: cleanUrl,
    outputDir,
    videoQuality: options?.videoQuality,
    onProgress: options?.onProgress
  });

  if (dlPath && fs.existsSync(dlPath)) {
    return { isVideo: true, localPath: dlPath };
  }

  throw new Error('Example download failed');
}

const exampleApp: AppModule = {
  name: 'example',
  domains: ['example.com', 'ex.am'],
  download: downloadExample
};

export default exampleApp;
```

## `AppDownloadResult` Fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `isVideo` | `boolean` | `true` for video, `false` for photo/album/audio |
| `isAudio` | `boolean` | Optional; set `true` for audio-only tracks |
| `localPath` | `string` | Path to downloaded single file (video, audio, or photo) |
| `imagePaths` | `string[]` | Optional; array of file paths for multi-photo albums |
| `title` | `string` | Optional; media title or caption |
| `artists` | `string` | Optional; artist/performer name for audio |
| `album` | `string` | Optional; album name for audio |
| `thumbPath` | `string` | Optional; path to 320x320 JPG thumbnail |

## Verification

From the `krupez-bot` root directory, run:

```bash
npm run build
```

Ensure TypeScript compiles with zero errors before committing to `krupez-modules`.
