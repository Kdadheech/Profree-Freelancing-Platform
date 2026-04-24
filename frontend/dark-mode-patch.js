const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(srcDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Helper safely replace without double appending
  const safeReplace = (target, replacement) => {
    const regex = new RegExp(target + '(?![\\\\s]*dark:)', 'g');
    content = content.replace(regex, replacement);
  };

  safeReplace('bg-slate-50', 'bg-slate-50 dark:bg-slate-950');
  safeReplace('bg-gray-50', 'bg-gray-50 dark:bg-gray-950');
  // Need to be careful with bg-white so it doesn't break already darked things
  safeReplace('bg-white', 'bg-white dark:bg-slate-900');
  
  safeReplace('text-slate-900', 'text-slate-900 dark:text-slate-100');
  safeReplace('text-gray-900', 'text-gray-900 dark:text-gray-100');
  safeReplace('text-slate-800', 'text-slate-800 dark:text-slate-200');
  safeReplace('text-gray-800', 'text-gray-800 dark:text-gray-200');
  safeReplace('text-slate-700', 'text-slate-700 dark:text-slate-300');
  safeReplace('text-gray-700', 'text-gray-700 dark:text-gray-300');
  safeReplace('text-slate-600', 'text-slate-600 dark:text-slate-400');
  safeReplace('text-gray-600', 'text-gray-600 dark:text-gray-400');
  safeReplace('text-slate-500', 'text-slate-500 dark:text-slate-400');
  safeReplace('text-gray-500', 'text-gray-500 dark:text-gray-400');

  safeReplace('border-slate-100', 'border-slate-100 dark:border-slate-800');
  safeReplace('border-gray-100', 'border-gray-100 dark:border-gray-800');
  safeReplace('border-slate-200', 'border-slate-200 dark:border-slate-700');
  safeReplace('border-gray-200', 'border-gray-200 dark:border-gray-700');

  fs.writeFileSync(filePath, content, 'utf8');
});

console.log("Done adding dark mode classes.");
