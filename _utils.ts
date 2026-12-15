import axios from 'axios';
import * as fs from 'fs';

export async function streamToFile(
  url: string,
  filePath: string,
  headers?: Record<string, string>,
  timeout: number = 20000
): Promise<void> {
  const writer = fs.createWriteStream(filePath);
  const res = await axios({
    url,
    method: 'GET',
    responseType: 'stream',
    headers,
    timeout
  });

  await new Promise<void>((resolve, reject) => {
    res.data.on('error', (err: Error) => {
      writer.destroy();
      reject(err);
    });
    writer.on('finish', resolve);
    writer.on('error', reject);
    res.data.pipe(writer);
  });
}
