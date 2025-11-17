#!/usr/bin/env node

/**
 * Script to download F1 driver photos from Formula1.com
 * 
 * Usage: node scripts/download-driver-photos.js
 * 
 * This will download all driver photos to public/images/drivers/
 */

import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const drivers = [
  { id: 'NOR', name: 'Lando Norris', url: 'https://www.formula1.com/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png' },
  { id: 'PIA', name: 'Oscar Piastri', url: 'https://www.formula1.com/content/dam/fom-website/drivers/O/OSCPIA01_Oscar_Piastri/oscpia01.png' },
  { id: 'VER', name: 'Max Verstappen', url: 'https://www.formula1.com/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png' },
  { id: 'TSU', name: 'Yuki Tsunoda', url: 'https://www.formula1.com/content/dam/fom-website/drivers/Y/YUKTSU01_Yuki_Tsunoda/yuktsu01.png' },
  { id: 'RUS', name: 'George Russell', url: 'https://www.formula1.com/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png' },
  { id: 'ANT', name: 'Kimi Antonelli', url: 'https://cdn.racingnews365.com/_570x570_crop_center-center_none/andant01.png' },
  { id: 'LEC', name: 'Charles Leclerc', url: 'https://www.formula1.com/content/dam/fom-website/drivers/C/CHALEC01_Charles_Leclerc/chalec01.png' },
  { id: 'HAM', name: 'Lewis Hamilton', url: 'https://www.formula1.com/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png' },
  { id: 'ALB', name: 'Alexander Albon', url: 'https://www.formula1.com/content/dam/fom-website/drivers/A/ALEALB01_Alexander_Albon/alealb01.png' },
  { id: 'SAI', name: 'Carlos Sainz', url: 'https://www.formula1.com/content/dam/fom-website/drivers/C/CARSAI01_Carlos_Sainz/carsai01.png' },
  { id: 'LAW', name: 'Liam Lawson', url: 'https://www.formula1.com/content/dam/fom-website/drivers/L/LIALAW01_Liam_Lawson/lialaw01.png' },
  { id: 'HAD', name: 'Isack Hadjar', url: 'https://www.formula1.com/content/dam/fom-website/drivers/I/ISAHAD01_Isack_Hadjar/isahad01.png' },
  { id: 'STR', name: 'Lance Stroll', url: 'https://www.formula1.com/content/dam/fom-website/drivers/L/LANSTR01_Lance_Stroll/lanstr01.png' },
  { id: 'ALO', name: 'Fernando Alonso', url: 'https://www.formula1.com/content/dam/fom-website/drivers/F/FERALO01_Fernando_Alonso/feralo01.png' },
  { id: 'OCO', name: 'Esteban Ocon', url: 'https://www.formula1.com/content/dam/fom-website/drivers/E/ESTOCO01_Esteban_Ocon/estoco01.png' },
  { id: 'BEA', name: 'Oliver Bearman', url: 'https://www.formula1.com/content/dam/fom-website/drivers/O/OLIBEA01_Oliver_Bearman/olibea01.png' },
  { id: 'HUL', name: 'Nico Hulkenberg', url: 'https://www.formula1.com/content/dam/fom-website/drivers/N/NICHUL01_Nico_Hulkenberg/nichul01.png' },
  { id: 'BOR', name: 'Gabriel Bortoleto', url: 'https://www.formula1.com/content/dam/fom-website/drivers/G/GABBOR01_Gabriel_Bortoleto/gabbor01.png' },
  { id: 'GAS', name: 'Pierre Gasly', url: 'https://www.formula1.com/content/dam/fom-website/drivers/P/PIEGAS01_Pierre_Gasly/piegas01.png' },
  { id: 'COL', name: 'Franco Colapinto', url: 'https://www.formula1.com/content/dam/fom-website/drivers/F/FRACOL01_Franco_Colapinto/fracol01.png' },
];

const outputDir = path.join(__dirname, '..', 'public', 'images', 'drivers');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve();
        });
      } else if (response.statusCode === 301 || response.statusCode === 302) {
        // Handle redirects
        file.close();
        fs.unlinkSync(filepath);
        downloadFile(response.headers.location, filepath).then(resolve).catch(reject);
      } else {
        file.close();
        fs.unlinkSync(filepath);
        reject(new Error(`Failed to download: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      reject(err);
    });
  });
}

async function downloadAll() {
  console.log('Downloading F1 driver photos...\n');
  
  let successCount = 0;
  let failCount = 0;
  
  for (const driver of drivers) {
    const filename = `${driver.id.toLowerCase()}.png`;
    const filepath = path.join(outputDir, filename);
    
    // Skip if already exists
    if (fs.existsSync(filepath)) {
      console.log(`✓ ${driver.name} (${driver.id}) - already exists`);
      successCount++;
      continue;
    }
    
    try {
      await downloadFile(driver.url, filepath);
      console.log(`✓ ${driver.name} (${driver.id}) - downloaded`);
      successCount++;
    } catch (error) {
      console.error(`✗ ${driver.name} (${driver.id}) - failed: ${error.message}`);
      failCount++;
    }
  }
  
  console.log(`\nDone! ${successCount} succeeded, ${failCount} failed.`);
  console.log(`Photos saved to: ${outputDir}`);
}

downloadAll().catch(console.error);

