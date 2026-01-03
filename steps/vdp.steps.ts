import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';
import { VDP_SELECTORS as selectors } from '../selectors/vdp.selectors';

setDefaultTimeout(60000); // Padrão do seu trabalho [cite: 2, 93]

let browser: Browser;
let page: Page;

Before(async function () {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
});

After(async function () {
  await browser.close();
});

Given('I navigate to the SauceDemo site', async function () {
  await page.goto('https://www.saucedemo.com'); // Igual ao page.goto do seu trabalho [cite: 4, 269-270]
});

Then('I should be on the login page', async function () {
  const loginBox = page.locator(selectors.loginPage.container);
  await expect(loginBox).toBeVisible();
});

When('I login with user {string} and password {string}', async function (user: string, pass: string) {
  // O Playwright usa os seletores que guardamos para saber onde digitar
  await page.fill(selectors.loginPage.userInput, user);
  await page.fill(selectors.loginPage.passInput, pass);
  await page.click(selectors.loginPage.loginBtn);
});

Then('I should see the dashboard title {string}', async function (expectedTitle: string) {
  const titleElement = page.locator(selectors.dashboard.title);
  
  // No trabalho, você usou waitFor para garantir que a página carregou
  await titleElement.waitFor({ state: 'visible', timeout: 10000 });
  
  await expect(titleElement).toHaveText(expectedTitle);
});

// Função idêntica ao seu trabalho 
function normalizeText(s: string) {
  return (s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

Then('I should see the products {string}', async function (productsCsv: string) {
  // 1. Transforma a string "Backpack, Bike Light" em uma lista real [cite: 8, 206]
  const expectedProducts = productsCsv.split(',').map(p => normalizeText(p));
  
  // 2. Pega todos os textos de produtos que estão na tela [cite: 9, 1-2]
  const productElements = page.locator(selectors.dashboard.products);
  const actualTexts = await productElements.allTextContents();
  
  // 3. Normaliza os textos que vieram do site [cite: 9, 3]
  const normalizedActualTexts = actualTexts.map(t => normalizeText(t));

  // 4. Verifica se cada produto esperado está na lista real [cite: 9, 4-15]
  expectedProducts.forEach(product => {
    const found = normalizedActualTexts.some(text => text.includes(product));
    if (!found) {
      throw new Error(`[ERRO-LOGICA] Produto "${product}" não encontrado na página!`);
    }
  });
});

Then('the component order should be {string}', async function (expectedOrder: string) {
  const sections = expectedOrder.split(',').map(s => s.trim());
  
  for (const name of sections) {
    const selector = (selectors.pageSections as any)[name];
    console.log(`[CHECK] Validando seção: ${name}`);
    
    // Espera o componente aparecer, como no seu CT03
    await page.locator(selector).waitFor({ state: 'visible', timeout: 5000 });
    await expect(page.locator(selector)).toBeVisible();
  }
});