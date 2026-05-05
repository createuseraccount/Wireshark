import fs from 'fs';
import path from 'path';

const filesToFix = [
  'src/App.tsx',
  'src/components/Home.tsx',
  'src/components/Filters.tsx',
  'src/components/Scenarios.tsx',
  'src/components/Learning.tsx',
  'src/components/ProxySG.tsx',
  'src/components/Profile.tsx',
];

for (const file of filesToFix) {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/\\`/g, '`');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed ${file}`);
  }
}
