# NetLens

A desktop network terminal for engineers who work across heterogeneous infrastructure. NetLens combines terminal sessions, operational tooling and optional AI-assisted troubleshooting in one workspace.

**Status:** Early development (0.1.0). Intended for evaluation and lab use; production readiness has not been established.

## Capabilities

- SSH, serial console, Telnet and local shell sessions; prefer SSH over unencrypted Telnet.
- Multi-tab and split-pane workflows, command macros and broadcast input.
- SSH host-key prompts, SFTP, port forwarding, session management and topology views.
- Search and configurable terminal highlighting.
- Optional AI assistance for interpreting command output and logs.

## Architecture

```mermaid
flowchart LR
    UI["React / TypeScript workspace"] --> IPC["Electron preload bridge"]
    IPC --> Main["Electron main process"]
    Main --> Term["SSH / serial / local terminals"]
    Main --> Store["Local session storage"]
    Main --> AI["Configured AI provider"]
```

Electron isolates the renderer behind a preload API. Native modules provide terminal and serial connectivity; the main process manages sessions and persistence.

## Development

Install a supported Node.js release and platform build prerequisites for native modules, then run:

```sh
git clone https://github.com/sandeeplingam1/NetLens.git
cd NetLens
npm ci
npm run dev
```

Run the existing Vitest suite with `npm test`. Build platform packages with `npm run build:mac`, `npm run build:win` or `npm run build:linux` on a compatible runner. Consult [Releases](https://github.com/sandeeplingam1/NetLens/releases) for any published artifacts; do not assume an installer exists for every platform.

## Security and data handling

Use test devices and non-sensitive sample output during evaluation. AI features may transmit selected terminal context to the configured provider. Review the provider and redact credentials, internal hostnames, addresses and operational data before submitting it. Local storage and credential handling require security review before production use. Verify SSH host keys, and review all commands before broadcasting them to multiple devices.

## Technology

Electron, React, TypeScript, Vite, xterm.js, ssh2, serialport, Zustand and Vitest.

## License

The package metadata declares MIT. Refer to the repository's licensing information before redistribution.
