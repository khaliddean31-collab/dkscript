const KEYWORDS = {
    // Basic Output
    'show': 'console.log',
    'talk': 'console.log',
    'spill': 'console.log',
    'shout': 'console.log',
    'write': 'console.log',

    // Variables & Constants
    'draft': 'let',
    'solid': 'const',
    'keep': 'var',
    'store': 'let',
    'gift': 'let',
    'fixed': 'const',
    'lock': 'const',

    // Control Flow
    'when': 'if',
    'other': 'else',
    'thru': 'for',
    'stay': 'while',
    'stop': 'break',
    'next': 'continue',
    'match': 'switch',
    'site': 'case',
    'base': 'default',
    'check': 'if',
    'maybe': 'if',
    'otherwise': 'else',
    'nope': 'else',
    'loop': 'for',
    'repeat': 'for',
    'until': 'while',

    // Functions & Methods
    'flow': 'function',
    'step': '',
    'emit': 'return',
    'quick': 'async',
    'pause': 'await',
    'action': 'function',
    'task': 'function',
    'give': 'return',
    'deliver': 'return',
    'background': 'async',
    'wait': 'await',

    // Classes & Objects
    'mold': 'class',
    'onto': 'extends',
    'parent': 'super',
    'start': 'constructor',
    'stable': 'static',
    'self': 'this',
    'me': 'this',
    'make': 'new',
    'is': 'instanceof',

    // Error Handling
    'test': 'try',
    'trap': 'catch',
    'lastly': 'finally',
    'fire': 'throw',
    'attempt': 'try',
    'handle': 'catch',
    'raise': 'throw',

    // Values & Types
    'yeah': 'true',
    'nah': 'false',
    'void': 'null',
    'none': 'undefined',
    'empty': 'undefined',
    'correct': 'true',
    'wrong': 'false',
    'kind': 'typeof',
    'kindof': 'typeof',
    'wipe': 'delete',

    // Modules
    'fetch': 'import',
    'share': 'export',
    'src': 'from',
    'grab': 'import',
    'need': 'import',

    // Logic Keywords
    'within': 'in',
    'inside': 'of'
};

/**
 * A more advanced Lexer-based transpiler for DkScript.
 * It tokenizes the input to safely identify keywords while preserving
 * the structure, lines, and content of non-code elements.
 */
export function transpile(code) {
    // This regex splits the code into:
    // 1. Strings (handles escaping and all quote types)
    // 2. Multi-line comments
    // 3. Single-line comments
    // 4. Words (identifiers, keywords, numbers)
    // 5. Whitespace (preserved exactly for line numbering)
    // 6. Symbols (operators, punctuation)
    const tokenRegex = /("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`|\/\*[\s\S]*?\*\/|\/\/.*|\w+|[ \t\r\n]+|[^\w\s])/g;
    
    let tokens = code.match(tokenRegex) || [];
    
    return tokens.map(token => {
        // If it's a string or comment, leave it alone
        if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`') || token.startsWith('/')) {
            return token;
        }
        
        // If it's a word, check if it's a keyword
        const lowerToken = token.toLowerCase();
        
        // Special case: 'step' should be empty
        if (lowerToken === 'step') return "";
        
        if (KEYWORDS[lowerToken]) {
            return KEYWORDS[lowerToken];
        }
        
        return token;
    }).join("");
}
