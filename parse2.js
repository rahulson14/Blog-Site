const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const html = fs.readFileSync('output.html', 'utf8');
const dom = new JSDOM(html);
const document = dom.window.document;

function printStructure(node, depth = 0) {
    if (depth > 8) return;
    if (['DIV', 'MAIN', 'ARTICLE', 'SECTION', 'HEADER', 'ASIDE', 'IMG', 'H1', 'P'].includes(node.tagName)) {
        let classes = node.className;
        let style = node.getAttribute('style') || '';
        let info = `<${node.tagName.toLowerCase()}`;
        if (classes) info += ` class="${classes}"`;
        if (style) info += ` style="${style.substring(0, 50)}"`;
        info += '>';
        
        console.log('  '.repeat(depth) + info);
        for (let child of node.children) {
            printStructure(child, depth + 1);
        }
    } else {
        for (let child of node.children) {
            printStructure(child, depth);
        }
    }
}

const main = document.querySelector('main') || document.querySelector('body');
if (main) {
    printStructure(main);
}
