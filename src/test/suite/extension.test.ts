import * as assert from 'assert';
import { suite, test } from 'mocha';
import * as vscode from 'vscode';

suite('Close All Non-terminal Tabs Command', () => {
  test('Only terminal tabs remain after closing non-terminal tabs', async () => {
    await vscode.commands.executeCommand('workbench.action.closeAllEditors');

    const firstDocument = await vscode.workspace.openTextDocument({ content: 'First', language: 'plaintext' });
    await vscode.window.showTextDocument(firstDocument, { preview: false });

    const secondDocument = await vscode.workspace.openTextDocument({ content: 'Second', language: 'plaintext' });
    await vscode.window.showTextDocument(secondDocument, { preview: false });

    const terminal = vscode.window.createTerminal({
      name: 'Test Terminal',
      location: vscode.TerminalLocation.Editor
    });
    terminal.show(true);

    await waitFor(async () => getAllTabs().length >= 3);

    await vscode.commands.executeCommand('close-all-non-terminal-tabs.closeNonTerminalTabs');

    await waitFor(() => {
      const tabs = getAllTabs();
      return tabs.length >= 1 && tabs.every(isTerminalTab);
    });

    const remainingTabs = getAllTabs();
    assert.ok(remainingTabs.length >= 1, 'Expected at least one terminal tab to remain open.');
    for (const tab of remainingTabs) {
      assert.ok(isTerminalTab(tab), `Non-terminal tab remained open (${tab.label}).`);
    }

    terminal.dispose();
    await waitFor(() => getAllTabs().length === 0);
  });
});

function getAllTabs(): vscode.Tab[] {
  return vscode.window.tabGroups.all.flatMap(group => group.tabs);
}

function isTerminalTab(tab: vscode.Tab): boolean {
  const input = tab.input;

  if (!input) {
    return false;
  }

  return typeof vscode.TabInputTerminal !== 'undefined' && input instanceof vscode.TabInputTerminal;
}

async function waitFor(condition: () => boolean | Thenable<boolean>, timeoutMs = 5000, intervalMs = 50): Promise<void> {
  const start = Date.now();

  while (true) {
    const result = await condition();
    if (result) {
      return;
    }

    if (Date.now() - start > timeoutMs) {
      throw new Error('Timed out waiting for condition.');
    }

    await delay(intervalMs);
  }
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
