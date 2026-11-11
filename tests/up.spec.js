import {test, expect} from '@playwright/test';

test('single upload files',async ({page})=>{   

  await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

  //const filePath = path.resolve('tests', 'Ranjith_QA_latest_v2.pdf');
  await page.locator('#filesToUpload').setInputFiles('tests/Ranjith_QA_latest_v2.pdf');

  await page.waitForTimeout(5000);

  await expect(page.locator('#fileList > li:nth-child(1)')).toHaveText('Ranjith_QA_latest_v2.pdf');

  await page.waitForTimeout(5000);

});

test('multiple upload files',async ({page})=>{

await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

//const filePath1 = path.resolve('tests', 'Ranjith_QA_latest_v2.pdf');
//const filePath2 = path.resolve('tests', 'EXAM_Admit_Card (1).pdf');
await page.locator('#filesToUpload').setInputFiles([
  'tests/Ranjith_QA_latest_v2.pdf',
  'tests/EXAM_Admit_Card (1).pdf'
])

await page.waitForTimeout(5000);

//await expect(page.locator('#fileList > li:nth-child(1)')).toHaveText('Ranjith_QA_latest_v2.pdf');
//await expect(page.locator('#fileList > li:nth-child(2)')).toHaveText('EXAM_Admit_Card (1).pdf');

expect(await page.locator('#fileList > li:nth-child(1)')).toHaveText('Ranjith_QA_latest_v2.pdf');
expect(await page.locator('#fileList > li:nth-child(2)')).toHaveText('EXAM_Admit_Card (1).pdf');

// remove files from the list

await page.locator('#filesToUpload').setInputFiles([])

await page.waitForTimeout(5000);

expect(await page.locator('#fileList > li:nth-child(1)')).toHaveText('No Files Selected');

})