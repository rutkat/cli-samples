#!/usr/bin/env python3
"""
Hello World CLI - Python Example

A simple CLI tool demonstrating modern Python CLI development patterns.
Uses click for argument parsing and rich for terminal formatting.
"""

import platform
import sys
from pathlib import Path
from typing import Optional

import click
from rich.console import Console
from rich.text import Text

console = Console()


@click.group(invoke_without_command=True)
@click.option('-v', '--verbose', count=True, help='Increase verbosity')
@click.option('-o', '--output', type=click.Path(), help='Output file')
@click.version_option(version='0.1.0', prog_name='hello')
@click.pass_context
def cli(ctx: click.Context, verbose: int, output: Optional[str]) -> None:
    """
    A hello world CLI tool built with Python.
    """
    ctx.ensure_object(dict)
    ctx.obj['verbose'] = verbose
    ctx.obj['output'] = output

    # Handle verbosity
    if verbose >= 1:
        console.print('[blue][INFO][/blue] Debug mode enabled')
    if verbose >= 2:
        console.print('[yellow][DEBUG][/yellow] Extra debug mode enabled')

    # Handle output file
    if output:
        console.print(f'[blue][INFO][/blue] Output will be written to: {output}')

    # Default behavior when no command is provided
    if ctx.invoked_subcommand is None:
        text = Text()
        text.append('Hello, ')
        text.append('World', style='bold cyan')
        text.append('!')
        console.print(text)

        console.print()
        console.print(f"Run [yellow]hello --help[/yellow] for usage information.")


@cli.command()
@click.argument('name', default='World')
@click.option('-i', '--informal', is_flag=True, help='Use informal greeting')
@click.pass_context
def greet(ctx: click.Context, name: str, informal: bool) -> None:
    """Greet someone."""
    text = Text()

    if informal:
        text.append('Hey there, ', style='bold green')
    else:
        text.append('Hello, ', style='bold green')

    text.append(name, style='bold cyan')
    text.append('! 👋')

    console.print(text)


@cli.command()
@click.argument('name', default='World')
@click.pass_context
def bye(ctx: click.Context, name: str) -> None:
    """Say goodbye to someone."""
    text = Text()
    text.append('Goodbye, ', style='bold red')
    text.append(name, style='bold cyan')
    text.append('! 👋')

    console.print(text)


@cli.command()
@click.option('-a', '--all', 'show_all', is_flag=True, help='Show all details')
@click.pass_context
def info(ctx: click.Context, show_all: bool) -> None:
    """Print system information."""
    console.print('[bold]=== System Information ===[/bold]')
    console.print(f'  OS: {platform.system()} ({platform.platform()})')
    console.print(f'  Arch: {platform.machine()}')
    console.print(f'  Python: {platform.python_version()}')

    if show_all:
        console.print(f'  Current dir: {Path.cwd()}')
        console.print(f'  Home dir: {Path.home()}')


if __name__ == '__main__':
    cli(obj={})
