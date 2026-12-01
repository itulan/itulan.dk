# 🕹 ITU LAN Services

[![Deploy to GitHub Pages](https://github.com/itulan/itulan.dk/actions/workflows/deploy.yml/badge.svg)](https://github.com/itulan/itulan.dk/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> ITU LAN is a student driven organization at the [IT University of Copenhagen](https://en.itu.dk/). ITU LAN is responsible for organizing and hosting the biannual LAN event at the IT University of Copenhagen.

This repository contains the source code for ITU LAN's main web site—[itulan.dk](https://itulan.dk).

## ▶️ Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes. See deployment for notes on how to deploy the project on a live system.

### 🧰 Prerequisites

You should have installed the following:

- [Node.js](https://nodejs.org/en/)

## Setup

The following commands will get you up and running:

### Install

Please run the following command once, it'll prepare git hooks so all commits are formatted automatically.

```bash
$ npm run prepare
```

To install npm libraries, run

```bash
$ npm run install
```

### Dev Server

To start the dev server, with HMR, run

```bash
$ npm run dev
```

### Build

Build files will be placed in `./dist/client`.

```bash
$ npm run build
```

To check that everything is ok after `npm build`, serve static files using either [serve](https://github.com/vercel/serve#readme) or [vike](https://vike.dev/pre-rendering#cli-instead-of-server)'s preview function.

```bash
$ serve dist
$ npm run preview
```

## 🔥 Deployment

On pushes to main, the website will be built and deployed automatically to GitHub pages.
Can also be deployed manually via a workflow dispatch on GitHub Actions, for deploy.yml.

## 🛠 Built With

- [React](https://react.dev/) - The library for UI
- [Vite](https://vite.dev/) - The build tool for Web
- [Vike](https://vike.dev/) - Vite's SSR plugin

## 🖋 Authors

- **Kasper Olsen** - _Initial work_ - [GitHub](https://github.com/svopper) | [LinkedIn](https://www.linkedin.com/in/olsenkasper/)
- **Tobias** - _Reworked to React_ - [GitHub](https://github.com/tobio0310)

See also the list of [contributors](https://github.com/itulan/itulan.dk/graphs/contributors) who participated in this project.

## 📝 License

MIT License

## 🤝 Contributing

Pull requests are welcome, but feel free to contact the tech lead, if you want to be a collaborator.
