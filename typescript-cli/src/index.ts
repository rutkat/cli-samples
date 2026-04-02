#!/usr/bin/env node

/**
 * Hello World CLI - TypeScript Example
 *
 * A simple CLI tool demonstrating modern TypeScript CLI development patterns.
 * Uses commander for argument parsing and chalk for terminal colors.
 */

import { Command } from 'commander';
import chalk from 'chalk';
import os from 'os';
import path from 'path';

const program = new Command();

program
  .name('hello')
  .description('A hello world CLI tool built with TypeScript')
  .version('0.1.0')
  .option('-v, --verbose', 'enable verbose output')
  .option('-o, --output <file>', 'output file');

// Greet command
program
  .command('greet [name]')
  .description('Greet someone')
  .option('-i, --informal', 'use informal greeting')
  .action((name = 'World', options) => {
    const informal = options.informal as boolean;

    if (informal) {
      console.log(`${chalk.green.bold('Hey there')}, ${chalk.cyan(name)}! 👋`);
    } else {
      console.log(`${chalk.green.bold('Hello')}, ${chalk.cyan(name)}! 👋`);
    }
  });

// Bye command
program
  .command('bye [name]')
  .description('Say goodbye to someone')
  .action((name = 'World') => {
    console.log(`${chalk.red.bold('Goodbye')}, ${chalk.cyan(name)}! 👋`);
  });

// Info command
program
  .command('info')
  .description('Print system information')
  .option('-a, --all', 'show all details')
  .action((options) => {
    console.log(chalk.bold('=== System Information ==='));
    console.log(`  OS: ${os.type()} (${os.platform()})`);
    console.log(`  Arch: ${os.arch()}`);
    console.log(`  Node: ${process.version}`);

    if (options.all) {
      console.log(`  Current dir: ${process.cwd()}`);
      console.log(`  Home dir: ${os.homedir()}`);
      console.log(`  CPUs: ${os.cpus().length}`);
    }
  });

// Default action (no command)
program.on('command:*', () => {
  console.error('Invalid command: %s\nSee --help for a list of available commands.', program.args.join(' '));
  process.exit(1);
});

// Handle case when no command is provided
if (process.argv.length <= 2) {
  console.log(`${chalk.green.bold('Hello')}, ${chalk.cyan('World')}!`);
  console.log();
  console.log(`Run ${chalk.yellow('hello --help')} for usage information.`);
} else {
  program.parse(process.argv);
}

// Handle global options
const options = program.opts();
if (options.verbose) {
  console.log(chalk.blue('[INFO]'), 'Debug mode enabled');
}
if (options.output) {
  console.log(chalk.blue('[INFO]'), `Output will be written to: ${options.output}`);
}
