[project]
name = "hello-cli"
version = "0.1.0"
description = "A hello world CLI tool in Python"
readme = "README.md"
requires-python = ">=3.8"
dependencies = [
    "click>=8.1.0",
    "rich>=13.0.0",
]

[project.scripts]
hello = "hello_cli:cli"

[build-system]
requires = ["setuptools>=61.0"]
build-backend = "setuptools.build_meta"
