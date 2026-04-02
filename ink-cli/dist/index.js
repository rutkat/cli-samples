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
const Greet = ({ name, informal }) => (React.createElement(Box, null,
    React.createElement(Text, { bold: true, color: "green" }, informal ? 'Hey there' : 'Hello'),
    React.createElement(Text, null, ", "),
    React.createElement(Text, { bold: true, color: "cyan" }, name),
    React.createElement(Text, null, "! \uD83D\uDC4B")));
// Goodbye component
const Bye = ({ name }) => (React.createElement(Box, null,
    React.createElement(Text, { bold: true, color: "red" }, "Goodbye"),
    React.createElement(Text, null, ", "),
    React.createElement(Text, { bold: true, color: "cyan" }, name),
    React.createElement(Text, null, "! \uD83D\uDC4B")));
// System info component
const Info = ({ showAll }) => (React.createElement(Box, { flexDirection: "column" },
    React.createElement(Text, { bold: true }, "=== System Information ==="),
    React.createElement(Box, null,
        React.createElement(Text, null,
            "  OS: ",
            os.type(),
            " (",
            os.platform(),
            ")")),
    React.createElement(Box, null,
        React.createElement(Text, null,
            "  Arch: ",
            os.arch())),
    React.createElement(Box, null,
        React.createElement(Text, null,
            "  Node: ",
            process.version)),
    showAll && (React.createElement(React.Fragment, null,
        React.createElement(Box, null,
            React.createElement(Text, null,
                "  Current dir: ",
                process.cwd())),
        React.createElement(Box, null,
            React.createElement(Text, null,
                "  Home dir: ",
                os.homedir())),
        React.createElement(Box, null,
            React.createElement(Text, null,
                "  CPUs: ",
                os.cpus().length))))));
// Default greeting component
const DefaultGreeting = () => (React.createElement(Box, { flexDirection: "column" },
    React.createElement(Box, null,
        React.createElement(Text, { bold: true, color: "green" }, "Hello"),
        React.createElement(Text, null, ", "),
        React.createElement(Text, { bold: true, color: "cyan" }, "World"),
        React.createElement(Text, null, "!")),
    React.createElement(Box, { marginTop: 1 },
        React.createElement(Text, null, "Run "),
        React.createElement(Text, { color: "yellow" }, "hello --help"),
        React.createElement(Text, null, " for usage information."))));
// Main app component (not used with renderToString, but kept for reference)
const App = ({ command, name, informal, showAll, verbose, output, }) => {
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
    render(React.createElement(Greet, { name: name, informal: options.informal ?? false }));
});
// Bye command
program
    .command('bye [name]')
    .description('Say goodbye to someone')
    .action((name = 'World') => {
    render(React.createElement(Bye, { name: name }));
});
// Info command
program
    .command('info')
    .description('Print system information')
    .option('-a, --all', 'show all details')
    .action((options) => {
    render(React.createElement(Info, { showAll: options.all ?? false }));
});
// Default action when no command is provided
program
    .action(() => {
    render(React.createElement(DefaultGreeting, null));
});
program.parse(process.argv);
