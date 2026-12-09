const fs = require('fs').promises;
const os = require('os');
const path = require('path');
const vscode = require('vscode');
const { buildAgentFile, slugifyAgentName } = require('./agentFile');

async function askForValue(prompt, placeHolder) {
  const value = await vscode.window.showInputBox({
    prompt,
    placeHolder,
    ignoreFocusOut: true,
    validateInput: (input) => input.trim() ? undefined : 'This field is required.'
  });

  return value?.trim();
}

async function createUserAgent() {
  const name = await askForValue('What should this agent be called?', 'Code Reviewer');
  if (!name) {
    return;
  }

  const description = await askForValue(
    'Briefly describe what this agent does.',
    'Reviews code for correctness and missing tests'
  );
  if (!description) {
    return;
  }

  const instructions = await askForValue(
    'What instructions should the agent follow?',
    'Review the requested code and report actionable findings with file references.'
  );
  if (!instructions) {
    return;
  }

  const agentsDirectory = path.join(os.homedir(), '.copilot', 'agents');
  const filePath = path.join(agentsDirectory, `${slugifyAgentName(name)}.agent.md`);

  try {
    await fs.mkdir(agentsDirectory, { recursive: true });
    await fs.writeFile(filePath, buildAgentFile({ name, description, instructions }), {
      encoding: 'utf8',
      flag: 'wx'
    });
  } catch (error) {
    if (error.code === 'EEXIST') {
      await vscode.window.showWarningMessage(
        `An agent already exists at ${filePath}. Nothing was overwritten. Choose a different name.`
      );
      return;
    }

    await vscode.window.showErrorMessage(`Could not create the user agent: ${error.message}`);
    return;
  }

  try {
    const document = await vscode.workspace.openTextDocument(vscode.Uri.file(filePath));
    await vscode.window.showTextDocument(document);
    await vscode.window.showInformationMessage(`Created user agent: ${filePath}`);
  } catch (error) {
    await vscode.window.showErrorMessage(
      `The agent was created at ${filePath}, but VS Code could not open it: ${error.message}`
    );
  }
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('agentCreator.createUserAgent', createUserAgent)
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
