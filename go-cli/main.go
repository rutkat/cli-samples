// Hello World CLI - Go Example
//
// A simple CLI tool demonstrating modern Go CLI development patterns.
// Uses cobra for argument parsing.

package main

import (
	"fmt"
	"os"
	"runtime"

	"github.com/fatih/color"
	"github.com/spf13/cobra"
)

var (
	verbose bool
	output  string
)

// rootCmd represents the base command when called without any subcommands
var rootCmd = &cobra.Command{
	Use:   "hello",
	Short: "A hello world CLI tool",
	Long: `A modern CLI tool built with Go demonstrating
best practices for command-line tool development.`,
	Run: func(cmd *cobra.Command, args []string) {
		// Default behavior
		green := color.New(color.FgGreen, color.Bold)
		cyan := color.New(color.FgCyan)

		green.Print("Hello, ")
		cyan.Println("World!")

		fmt.Println()
		yellow := color.New(color.FgYellow)
		yellow.Printf("Run `%s --help` for usage information.\n", "hello")
	},
}

// greetCmd represents the greet command
var greetCmd = &cobra.Command{
	Use:   "greet [name]",
	Short: "Greet someone",
	Long:  `Send a greeting to the specified person.`,
	Args:  cobra.MaximumNArgs(1),
	Run: func(cmd *cobra.Command, args []string) {
		name := "World"
		if len(args) > 0 {
			name = args[0]
		}

		informal, _ := cmd.Flags().GetBool("informal")

		green := color.New(color.FgGreen, color.Bold)
		cyan := color.New(color.FgCyan)

		if informal {
			green.Print("Hey there, ")
		} else {
			green.Print("Hello, ")
		}
		cyan.Printf("%s", name)
		fmt.Println("! 👋")
	},
}

// byeCmd represents the bye command
var byeCmd = &cobra.Command{
	Use:   "bye [name]",
	Short: "Say goodbye to someone",
	Long:  `Say goodbye to the specified person.`,
	Args:  cobra.MaximumNArgs(1),
	Run: func(cmd *cobra.Command, args []string) {
		name := "World"
		if len(args) > 0 {
			name = args[0]
		}

		red := color.New(color.FgRed, color.Bold)
		cyan := color.New(color.FgCyan)

		red.Print("Goodbye, ")
		cyan.Printf("%s", name)
		fmt.Println("! 👋")
	},
}

// infoCmd represents the info command
var infoCmd = &cobra.Command{
	Use:   "info",
	Short: "Print system information",
	Long:  `Display information about the current system environment.`,
	Run: func(cmd *cobra.Command, args []string) {
		all, _ := cmd.Flags().GetBool("all")

		bold := color.New(color.Bold)
		bold.Println("=== System Information ===")
		fmt.Printf("  OS: %s\n", runtime.GOOS)
		fmt.Printf("  Arch: %s\n", runtime.GOARCH)

		if all {
			dir, _ := os.Getwd()
			home, _ := os.UserHomeDir()
			fmt.Printf("  Current dir: %s\n", dir)
			fmt.Printf("  Home dir: %s\n", home)
		}
	},
}

func init() {
	// Global flags
	rootCmd.PersistentFlags().BoolVarP(&verbose, "verbose", "v", false, "verbose output")
	rootCmd.PersistentFlags().StringVarP(&output, "output", "o", "", "output file")

	// greet command flags
	greetCmd.Flags().BoolP("informal", "i", false, "use informal greeting")

	// info command flags
	infoCmd.Flags().BoolP("all", "a", false, "show all details")

	// Add subcommands
	rootCmd.AddCommand(greetCmd)
	rootCmd.AddCommand(byeCmd)
	rootCmd.AddCommand(infoCmd)
}

func main() {
	if err := rootCmd.Execute(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
