import { Command } from 'commander';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { parse, resolve } from 'path';
import { homedir } from 'os';
import { compose, ComposeOptions } from './compose';
import { listThemes, themes } from './themes';

interface ConfigFile {
  theme?: string;
  padding?: number;
  radius?: number;
  dark?: boolean;
  shadow?: boolean;
  title?: string;
  apiKey?: string;
}

interface CliOptions {
  output?: string;
  outDir?: string;
  theme?: string;
  padding?: number;
  radius?: number;
  dark?: boolean;
  shadow?: boolean;
  title?: string;
  ai?: boolean;
  prompt?: string;
  listThemes?: boolean;
}

function getCommandOptions(command: Command): CliOptions {
  if (typeof command.optsWithGlobals === 'function') {
    return command.optsWithGlobals<CliOptions>();
  }
  return command.opts<CliOptions>();
}

function loadConfig(): ConfigFile {
  const configPath = resolve(homedir(), '.macshot.json');
  if (!existsSync(configPath)) return {};
  try {
    return JSON.parse(readFileSync(configPath, 'utf-8'));
  } catch {
    return {};
  }
}

function applyCommonOptions(command: Command): Command {
  return command
    .option('-t, --theme <name>', `Background theme (${Object.keys(themes).join(', ')})`)
    .option('--title <text>', 'Window title bar text')
    .option('--dark', 'Dark mode window frame')
    .option('--padding <px>', 'Padding around window (default: 80)', parseInt)
    .option('--radius <px>', 'Window corner radius (default: 10)', parseInt)
    .option('--shadow', 'Add drop shadow to window')
    .option('--ai', 'Use DALL-E to generate background')
    .option('--prompt <text>', 'Prompt for AI background generation');
}

function buildComposeOptions(
  input: string,
  cmdOptions: CliOptions,
  config: ConfigFile,
  output?: string
): ComposeOptions {
  return {
    input,
    output,
    theme: cmdOptions.theme ?? config.theme,
    dark: cmdOptions.dark ?? config.dark ?? false,
    title: cmdOptions.title ?? config.title,
    padding: cmdOptions.padding ?? config.padding,
    radius: cmdOptions.radius ?? config.radius,
    shadow: cmdOptions.shadow ?? config.shadow ?? false,
    ai: cmdOptions.ai,
    prompt: cmdOptions.prompt,
    apiKey: config.apiKey,
  };
}

function getBatchOutputPath(input: string, outDir: string): string {
  const file = parse(resolve(input));
  return resolve(outDir, `${file.name}-macshot.png`);
}

export async function run(): Promise<void> {
  const program = new Command();
  const config = loadConfig();

  applyCommonOptions(
    program
      .name('macshot')
      .description('Decorate screenshots with macOS window frames')
      .version('1.0.0')
      .argument('[input]', 'Input screenshot file')
  )
    .option('-o, --output <path>', 'Output file path')
    .option('--list-themes', 'List available themes')
    .action(
      async (
        input: string | undefined,
        _options: CliOptions,
        command: Command
      ) => {
      const cmdOptions = getCommandOptions(command);

      if (cmdOptions.listThemes) {
        listThemes();
        return;
      }

      if (!input) {
        console.error('❌ Error: missing input file. Usage: macshot <input.png>');
        process.exit(1);
      }

      try {
        const outputPath = await compose(
          buildComposeOptions(input, cmdOptions, config, cmdOptions.output)
        );
        console.log(`✅ Saved: ${outputPath}`);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(`❌ Error: ${message}`);
        process.exit(1);
      }
      }
    );

  applyCommonOptions(
    program
      .command('batch')
      .description('Convert multiple screenshots in one run')
      .argument('<files...>', 'Input screenshot files')
      .option(
        '--out-dir <path>',
        'Output directory path (default: ./macshot-output)',
        'macshot-output'
      )
  ).action(async (files: string[], _options: CliOptions, command: Command) => {
    const options = getCommandOptions(command);
    const outDir = resolve(options.outDir ?? 'macshot-output');
    let successCount = 0;
    let failureCount = 0;

    mkdirSync(outDir, { recursive: true });

    for (const input of files) {
      try {
        const outputPath = await compose(
          buildComposeOptions(input, options, config, getBatchOutputPath(input, outDir))
        );
        successCount += 1;
        console.log(`✅ Saved: ${outputPath}`);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        failureCount += 1;
        console.error(`❌ Failed: ${input} (${message})`);
      }
    }

    console.log(
      `Batch complete. ${successCount} succeeded, ${failureCount} failed. Output directory: ${outDir}`
    );

    if (failureCount > 0) {
      process.exit(1);
    }
  });

  await program.parseAsync();
}

if (require.main === module) {
  run().catch((err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`❌ Error: ${message}`);
    process.exit(1);
  });
}
