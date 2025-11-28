const vscode = require('vscode');

function activate(context) {
    console.log('Loon syntax extension is now active!');

    const formattingProvider = vscode.languages.registerDocumentFormattingEditProvider('loon', {
        provideDocumentFormattingEdits(document, options, token) {
            return formatLoonDocument(document);
        }
    });

    const rangeFormattingProvider = vscode.languages.registerDocumentRangeFormattingEditProvider('loon', {
        provideDocumentRangeFormattingEdits(document, range, options, token) {
            return formatLoonDocument(document, range);
        }
    });

    context.subscriptions.push(formattingProvider, rangeFormattingProvider);
}

function formatLoonDocument(document, range = null) {
    const edits = [];
    const startLine = range ? range.start.line : 0;
    const endLine = range ? range.end.line : document.lineCount - 1;
    
    const sections = [];
    let currentSection = [];

    // 分析文档结构
    for (let i = startLine; i <= endLine; i++) {
        const line = document.lineAt(i);
        const text = line.text;
        const trimmed = text.trim();
        
        // 检测节标题
        if (trimmed.match(/^\[.*\]$/)) {
            if (currentSection.length > 0) {
                sections.push([...currentSection]);
            }
            currentSection = [{ line: i, text: text, type: 'section' }];
        } else if (trimmed.startsWith('#') || trimmed === '') {
            currentSection.push({ line: i, text: text, type: trimmed.startsWith('#') ? 'comment' : 'empty' });
        } else if (text.includes('=')) {
            const parts = text.split('=');
            if (parts.length >= 2) {
                currentSection.push({ 
                    line: i, 
                    text: text, 
                    type: 'config',
                    key: parts[0].trim(),
                    value: parts.slice(1).join('=').trim()
                });
            } else {
                currentSection.push({ line: i, text: text, type: 'other' });
            }
        } else {
            currentSection.push({ line: i, text: text, type: 'other' });
        }
    }
    
    if (currentSection.length > 0) {
        sections.push(currentSection);
    }

    // 格式化每个节
    sections.forEach(section => {
        // 找出该节中最长的键长度
        const configLines = section.filter(item => item.type === 'config');
        let maxKeyLength = 0;
        
        configLines.forEach(item => {
            maxKeyLength = Math.max(maxKeyLength, item.key.length);
        });

        // 应用格式化
        configLines.forEach(item => {
            const newText = item.key.padEnd(maxKeyLength) + ' = ' + item.value;
            
            if (newText !== item.text) {
                const range = new vscode.Range(
                    item.line, 0, 
                    item.line, document.lineAt(item.line).text.length
                );
                edits.push(vscode.TextEdit.replace(range, newText));
            }
        });
    });

    return edits;
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};