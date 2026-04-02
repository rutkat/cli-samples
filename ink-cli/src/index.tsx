#!/usr/bin/env node

/**
 * Hello World CLI - React Ink Example
 *
 * A simple CLI tool demonstrating modern React-based CLI development patterns.
 * Uses Ink (React for CLIs) for rendering and commander for argument parsing.
 */

import React from 'react';
import { render, Box, Text } from 'ink';
import { Command } from 'commander';
import os from 'os';

// Greeting component
const Greet = ({ name, informal }: { name: string; informal: boolean }) => (
	<Box>
		<Text bold color="green">
			{informal ? 'Hey there' : 'Hello'}
		</Text>
		<Text>, </Text>
		<Text bold color="cyan">
			{name}
		</Text>
		<Text>! 👋</Text>
	</Box>
);

// Goodbye component
const Bye = ({ name }: { name: string }) => (
	<Box>
		<Text bold color="red">
			Goodbye
		</Text>
		<Text>, </Text>
		<Text bold color="cyan">
			{name}
		</Text>
		<Text>! 👋</Text>
	</Box>
);

// System info component
const Info = ({ showAll }: { showAll: boolean }) => (
	<Box flexDirection="column">
		<Text bold>=== System Information ===</Text>
		<Box>
			<Text>  OS: {os.type()} ({os.platform()})</Text>
		</Box>
		<Box>
			<Text>  Arch: {os.arch()}</Text>
		</Box>
		<Box>
			<Text>  Node: {process.version}</Text>
		</Box>
		{showAll && (
			<>
				<Box>
					<Text>  Current dir: {process.cwd()}</Text>
				</Box>
				<Box>
					<Text>  Home dir: {os.homedir()}</Text>
				</Box>
				<Box>
					<Text>  CPUs: {os.cpus().length}</Text>
				</Box>
			</>
		)}
	</Box>
);

// Default greeting component
const DefaultGreeting = () => (
	<Box flexDirection="column">
		<Box>
			<Text bold color="green">
				Hello
			</Text>
			<Text>, </Text>
			<Text bold color="cyan">
				World
			</Text>
			<Text>!</Text>
		</Box>
		<Box marginTop={1}>
			<Text>Run </Text>
			<Text color="yellow">hello --help</Text>
			<Text> for usage information.</Text>
		</Box>
	</Box>
);

// Main app component (not used with renderToString, but kept for reference)
const App = ({
	command,
	name,
	informal,
	showAll,
	verbose,
	output,
}: {
	command?: string;
	name: string;
	informal: boolean;
	showAll: boolean;
	verbose: number;
	output?: string;
}) => {
	// This component is not used with renderToString approach
	// but kept for reference
	return null;
};

// CLI setup with commander
const program = new Command();

program
	.name('hello')
	.description('A hello world CLI tool built with React Ink')
	.version('0.1.0')
	.option('-v, --verbose', 'enable verbose output (can be used multiple times)', (_, prev) => prev + 1, 0)
	.option('-o, --output <file>', 'output file');

// Greet command
program
	.command('greet [name]')
	.description('Greet someone')
	.option('-i, --informal', 'use informal greeting')
	.action((name = 'World', options) => {
		render(<Greet name={name} informal={options.informal ?? false} />);
	});

// Bye command
program
	.command('bye [name]')
	.description('Say goodbye to someone')
	.action((name = 'World') => {
		render(<Bye name={name} />);
	});

// Info command
program
	.command('info')
	.description('Print system information')
	.option('-a, --all', 'show all details')
	.action((options) => {
		render(<Info showAll={options.all ?? false} />);
	});

// Default action when no command is provided
program
	.action(() => {
		render(<DefaultGreeting />);
	});

program.parse(process.argv);
