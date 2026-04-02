//! Hello World CLI - Rust Example
//!
//! A simple CLI tool demonstrating modern Rust CLI development patterns.
//! Uses clap for argument parsing and colored for terminal colors.

use clap::{Parser, Subcommand};
use colored::Colorize;
use std::path::PathBuf;

/// A modern CLI tool built with Rust
#[derive(Parser)]
#[command(name = "hello")]
#[command(author = "Developer")]
#[command(version = "0.1.0")]
#[command(about = "A hello world CLI tool", long_about = None)]
struct Cli {
    /// Turn debugging information on
    #[arg(short, long, action = clap::ArgAction::Count)]
    verbose: u8,

    /// Output file (optional)
    #[arg(short, long, value_name = "FILE")]
    output: Option<PathBuf>,

    #[command(subcommand)]
    command: Option<Commands>,
}

#[derive(Subcommand)]
enum Commands {
    /// Greet someone
    Greet {
        /// Name of the person to greet
        #[arg(short, long, default_value = "World")]
        name: String,

        /// Use an informal greeting
        #[arg(short, long)]
        informal: bool,
    },

    /// Say goodbye to someone
    Bye {
        /// Name of the person to say goodbye to
        #[arg(short, long, default_value = "World")]
        name: String,
    },

    /// Print system information
    Info {
        /// Show all details
        #[arg(short, long)]
        all: bool,
    },
}

fn main() {
    let cli = Cli::parse();

    // Handle verbosity
    match cli.verbose {
        0 => {}
        1 => println!("{} Debug mode enabled", "[INFO]".blue()),
        2 => println!("{} Extra debug mode enabled", "[DEBUG]".yellow()),
        _ => println!("{} Trace mode enabled", "[TRACE]".green()),
    }

    // Handle output file
    if let Some(output) = cli.output.as_deref() {
        println!("{} Output will be written to: {}", "[INFO]".blue(), output.display());
    }

    // Handle commands
    match &cli.command {
        Some(Commands::Greet { name, informal }) => {
            if *informal {
                println!("{}, {}! 👋", "Hey there".green().bold(), name.cyan());
            } else {
                println!("{}, {}!", "Hello".green().bold(), name.cyan());
            }
        }
        Some(Commands::Bye { name }) => {
            println!("{}, {}! 👋", "Goodbye".red().bold(), name.cyan());
        }
        Some(Commands::Info { all }) => {
            println!("{}", "=== System Information ===".bold());
            println!("  OS: {}", std::env::consts::OS);
            println!("  Arch: {}", std::env::consts::ARCH);

            if *all {
                println!("  Current dir: {:?}", std::env::current_dir().unwrap_or_default());
                println!("  Home dir: {:?}", dirs::home_dir().unwrap_or_default());
            }
        }
        None => {
            // Default behavior when no command is provided
            println!("{}, {}!", "Hello".green().bold(), "World".cyan());
            println!();
            println!("Run `{} --help` for usage information.", "hello".yellow());
        }
    }
}
