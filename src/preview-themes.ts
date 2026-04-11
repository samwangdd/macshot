import { mkdirSync } from 'fs';
import { resolve } from 'path';
import { compose } from './compose';
import { themes } from './themes';

async function main(): Promise<void> {
  const input = resolve(process.cwd(), process.argv[2] ?? 'test-input.png');
  const outputDir = resolve(process.cwd(), process.argv[3] ?? 'theme-previews');

  mkdirSync(outputDir, { recursive: true });

  for (const themeName of Object.keys(themes)) {
    const output = resolve(outputDir, `${themeName}.png`);

    await compose({
      input,
      output,
      theme: themeName,
      title: themeName,
      shadow: true,
    });

    console.log(`Generated ${themeName}: ${output}`);
  }

  console.log(`\nDone. Theme previews saved to ${outputDir}`);
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`❌ Error: ${message}`);
  process.exit(1);
});
