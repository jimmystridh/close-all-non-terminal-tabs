# Close All Non-terminal Tabs

A VS Code extension that adds a command to close all editor tabs except terminal editors. Useful when you want to quickly clear your workspace while keeping your terminals intact.

## Features

- **Close All Non-terminal Tabs** command available from:
  - Command palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
  - Editor tab context menu (right-click on any tab)
- Handles dirty (unsaved) editors gracefully with warning messages
- Reports results: how many tabs were closed, if any couldn't be closed

## Installation

### From VSIX file

1. Download the `.vsix` file from the [releases page](https://github.com/jimmystridh/vscode-close-all-non-terminal-tabs/releases)
2. In VS Code, open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
3. Run `Extensions: Install from VSIX...`
4. Select the downloaded `.vsix` file

### From source

```bash
git clone https://github.com/jimmystridh/vscode-close-all-non-terminal-tabs.git
cd vscode-close-all-non-terminal-tabs
npm install
npm run compile
```

Then press `F5` to launch a VS Code instance with the extension loaded.

## Usage

1. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
2. Type "Close All Non-terminal Tabs" and select the command

Or right-click on any editor tab and select "Close All Non-terminal Tabs" from the context menu.

## Development

```bash
npm install
npm run compile
npm test
```

Tests launch VS Code in a headless instance and exercise the command against a mix of editor and terminal tabs.

## License

MIT
