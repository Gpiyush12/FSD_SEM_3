const fs = require('fs').promises;

async function writeFile() {
    try {
        await fs.writeFile('sample.txt', 'welcome to full stack development');
        console.log('file created successfully and data written successfully');
    } catch (err) {
        console.log('error creating file ', err);
    }
}

writeFile();
