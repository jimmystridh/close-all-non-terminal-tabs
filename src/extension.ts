import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    'close-all-non-terminal-tabs.closeNonTerminalTabs',
    async () => {
      const nonTerminalTabs = getNonTerminalTabs();

      if (nonTerminalTabs.length === 0) {
        void vscode.window.showInformationMessage('No non-terminal tabs to close.');
        return;
      }

      try {
        const closeResult = await vscode.window.tabGroups.close(nonTerminalTabs);
        const remainingSet = new Set(getNonTerminalTabs());
        const failedCount = nonTerminalTabs.filter(tab => remainingSet.has(tab)).length;
        const closedCount = nonTerminalTabs.length - failedCount;

        if (failedCount === 0 && closeResult) {
          void vscode.window.showInformationMessage(
            `Closed ${closedCount} non-terminal tab${closedCount === 1 ? '' : 's'}.`
          );
          return;
        }

        if (closedCount > 0) {
          void vscode.window.showWarningMessage(
            `Closed ${closedCount} non-terminal tab${closedCount === 1 ? '' : 's'}, but ${failedCount} ` +
              `could not be closed (e.g. dirty or locked editors).`
          );
          return;
        }

        void vscode.window.showWarningMessage('Unable to close non-terminal tabs.');
      } catch (error) {
        void vscode.window.showErrorMessage('Failed to close non-terminal tabs.');
        throw error;
      }
    }
  );

  context.subscriptions.push(disposable);
}

function getNonTerminalTabs(): vscode.Tab[] {
  const nonTerminalTabs: vscode.Tab[] = [];

  for (const group of vscode.window.tabGroups.all) {
    for (const tab of group.tabs) {
      if (!isTerminalTab(tab)) {
        nonTerminalTabs.push(tab);
      }
    }
  }

  return nonTerminalTabs;
}

function isTerminalTab(tab: vscode.Tab): boolean {
  const input = tab.input;

  if (!input) {
    return false;
  }

  if (typeof vscode.TabInputTerminal !== 'undefined' && input instanceof vscode.TabInputTerminal) {
    return true;
  }

  return false;
}

export function deactivate() {
  // Nothing to clean up.
}
