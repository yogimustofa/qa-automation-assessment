// test-runner.js
import inquirer from 'inquirer';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

// Scan both web-testing and api-testing folders
const folders = ['web-testing', 'api-testing'];
let allTestFiles = [];

folders.forEach(folder => {
  if (fs.existsSync(folder)) {
    const files = fs.readdirSync(folder)
      .filter(file => file.endsWith('.js') && !file.includes('.config'))
      .map(file => ({
        name: `${folder}/${file}`,
        value: `${folder}/${file}`
      }));
    allTestFiles = allTestFiles.concat(files);
  }
});

if (allTestFiles.length === 0) {
  console.log('❌ Tidak ada test file ditemukan!');
  process.exit(1);
}

inquirer
  .prompt([
    {
      type: 'list',
      name: 'testFile',
      message: 'Select a test to run:',
      choices: allTestFiles,
    },
  ])
  .then((answers) => {
    const selectedTest = answers.testFile;
    console.log(`\n🚀 Running: ${selectedTest}\n`);

    const child = spawn('npx', ['playwright', 'test', selectedTest, '--headed', '--project=chromium'], {
      stdio: 'inherit',
      shell: true,
    });

    child.on('close', (code) => {
      if (code !== 0) {
        console.log(`\n❌ Test failed with code ${code}`);
      } else {
        console.log(`\n✅ Test completed successfully!`);
      }
    });
  });
