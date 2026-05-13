# TimeComplexityAnalyzer-UI

# Overview

TimeComplexityAnalyzer-UI is an evolving educational benchmarking and algorithm visualization platform built with TypeScript and Node.js.

The project originally began as a command-line Time Complexity Analyzer created to explore how different algorithms scale as dataset sizes increase. The software demonstrated practical software engineering concepts including modular architecture, reusable functions, typed TypeScript development, algorithm analysis, persistent benchmark storage, and interactive terminal applications.

The project is now evolving into a larger web-based platform focused on:

- Algorithm benchmarking
- Performance visualization
- Big-O educational tools
- Runtime comparison graphs
- Interactive user interfaces
- Dataset experimentation
- Algorithm animation and visualization

The current implementation still includes the original command-line benchmark engine while future development will expand the project into a graphical web application with charts, dashboards, and visualization tools.

This repository serves as the active development branch for future UI and visualization features.

---

# Current Features

## Command-Line Benchmark Engine

The current benchmark engine allows users to:

- Select algorithms from an interactive menu
- Select dataset sizes
- Select dataset types
- Execute benchmark tests
- View execution times
- Store and display Top 5 benchmark results
- Compare performance across different algorithms and datasets

## Implemented Time Complexities

The current version demonstrates several common algorithm complexities:

- O(1) — Constant Time
- O(n) — Linear Time
- O(n log n) — Merge Sort
- O(n²) — Bubble Sort

## Current Dataset Types

- Random datasets
- Reverse-ordered datasets

## Persistent Benchmark Tracking

Benchmark results are saved and organized by:

- Algorithm
- Dataset size
- Dataset type

The system stores and displays Top 5 benchmark results for comparison and experimentation.

---

# Project Evolution Roadmap

The project is actively evolving from a command-line benchmarking application into a graphical educational platform.

## Planned Web UI Features

- Interactive web dashboard
- Algorithm selection menus
- Benchmark execution controls
- Real-time benchmark displays
- System information panels
- Responsive layout for desktop and mobile
- Benchmark history views
- Theme customization

## Planned Graphs and Visualization

Future versions may include:

- Runtime comparison bar charts
- Dataset scaling graphs
- Complexity growth curves
- Interactive benchmark plots
- Real-time performance visualization
- CPU and system comparison displays

## Planned Algorithm Visualization

Future educational visualization features may include:

- Animated sorting demonstrations
- Step-by-step algorithm execution
- Visual array manipulation
- Complexity comparison animations
- Educational Big-O explanations

---

# Current Architecture

The software is currently organized using a modular TypeScript architecture.

## Core Modules

- `algorithms.ts`
  - Contains benchmark algorithms

- `benchmarkRunner.ts`
  - Executes benchmark tests

- `benchmarkPresets.ts`
  - Stores benchmark configurations

- `dataGenerator.ts`
  - Creates benchmark datasets

- `menu.ts`
  - Handles command-line interaction

- `scoreboard.ts`
  - Stores and displays benchmark rankings

- `systemInfo.ts`
  - Retrieves system hardware information

- `timer.ts`
  - Measures benchmark execution time

- `types.ts`
  - Defines shared TypeScript interfaces and types

This modular structure allows the benchmark engine to remain reusable while future frontend and visualization layers are added separately.

---

# Future Technology Stack

## Current Technologies

- TypeScript
- Node.js
- npm
- ts-node
- Git
- GitHub

## Planned Technologies

Potential future technologies may include:

- React
- Vite
- Express.js
- Chart.js
- Recharts
- REST APIs
- WebSocket-based live updates

---

# How to Run the Current CLI Version

## Prerequisites

Install the following software before running the project:

- Node.js
- npm

## Clone the Repository

```bash
git clone https://github.com/e-arndt/TimeComplexityAnalyzer-UI.git