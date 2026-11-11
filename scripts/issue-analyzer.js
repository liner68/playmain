const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const repoRoot = path.resolve(__dirname, '..');

function read(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch (e) {
    console.error(`Could not read ${file}: ${e.message}`);
    process.exit(2);
  }
}

function listFilesRecursive(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? listFilesRecursive(fullPath) : [fullPath];
  });
}

function resolvePatternFile(pattern, searchDir, description) {
  const exactPath = path.resolve(repoRoot, pattern);
  if (fs.existsSync(exactPath) && fs.statSync(exactPath).isFile()) {
    return exactPath;
  }

  let regex;
  try {
    regex = new RegExp(pattern);
  } catch (e) {
    console.error(`Invalid regular expression for ${description}: ${pattern}`);
    console.error('If your pattern contains special characters such as $ or *, quote it on the command line.');
    process.exit(2);
  }

  const candidates = listFilesRecursive(searchDir).filter((file) => {
    const relativePath = path.relative(repoRoot, file).replace(/\\/g, '/');
    return regex.test(relativePath);
  });

  if (candidates.length === 1) {
    return candidates[0];
  }

  if (candidates.length > 1) {
    console.error(`Multiple ${description} files matched pattern: ${pattern}`);
    candidates.forEach((file) => console.error(` - ${file}`));
    process.exit(2);
  }

  console.error(`No ${description} file matched pattern: ${pattern}`);
  process.exit(2);
}

const testFilePattern = args[0] || 'tests/multiselectiondropdown.spec.js';
const testFile = resolvePatternFile(testFilePattern, path.resolve(repoRoot, 'tests'), 'test');
const errorFile = path.resolve(repoRoot, args[1] || 'test-results/multiselectiondropdown-singuplogin-chromium/error-context.md');

console.log(`Using test file pattern: ${testFilePattern}`);

const testSrc = read(testFile);
const errorSrc = read(errorFile);

console.log('Analyzing:');
console.log(' - test:', testFile);
console.log(' - error:', errorFile);
console.log('');

// Extract Expected/Received if present
const expMatch = errorSrc.match(/Expected:\s*(\d+)\s*\nReceived:\s*(\d+)/);
if (expMatch) {
  console.log(`Assertion mismatch detected — Expected: ${expMatch[1]}, Received: ${expMatch[2]}`);
} else {
  console.log('No numeric Expected/Received pair found in error context.');
}

// Heuristics: find selectors that include "options" (plural) — common mistake (should be "option")
const offendingSelectors = [];
const selectorRegex = /\b(?:\$\('#|page\.\$\$\(|page\.locator\(|page\.\$\(|page\.selectOption\(|page\.selectOption)\s*(['"`])([^'"`]+options[^'"`]+)\1/g;
let m;
while ((m = selectorRegex.exec(testSrc)) !== null) {
  offendingSelectors.push({match: m[0], selector: m[2]});
}

// Also search for literal text ' options' inside selector-like strings
const simpleRegex = /(['"`])([^'"`]*\boptions\b[^'"`]*)\1/g;
while ((m = simpleRegex.exec(testSrc)) !== null) {
  offendingSelectors.push({match: m[0], selector: m[2]});
}

if (offendingSelectors.length) {
  console.log('\nPotential incorrect selector(s) found (use of "options"):\n');
  offendingSelectors.forEach((o, i) => {
    console.log(`${i+1}. ${o.selector}`);
    // suggest replacement
    const suggestion = o.selector.replace(/\boptions\b/g, 'select option').replace(/>\s*label\s*/g, '> select ');
    console.log('   Suggestion:', suggestion);
    console.log('');
  });
} else {
  console.log('\nNo obvious "options"-based selector issues found in the test file.');
}

// Suggest concrete code snippet to count options
console.log('\nSuggested fix (replace the selector and use a Playwright locator):\n');
console.log("const options = await page.$$('#post-body-1307673142697428135 > div:nth-child(13) select option');");
console.log("await expect(options.length).toBe(7);");

console.log('\nBetter approach using Playwright locators:\n');
console.log("const locator = page.locator('#post-body-1307673142697428135 > div:nth-child(13) select');");
console.log('await expect(locator.locator("option")).toHaveCount(7);');

console.log('\nDone.');
