import { test, expect } from '@playwright/test';
import { CONFIG } from '../utils/config';
import { loadJsonData } from '../utils/dataLoader';

interface LoginTestCase {
  id: string;
  title: string;
  type: 'positive' | 'negative' | 'edge';
  scenario: string;
  email?: string;
  password?: string;
  expectedUrl?: string;
  expectToken?: boolean;
  expectedError?: string;
  expectedType?: string;
  expectedHeading?: string;
  failedAttempts?: number;
}

const testCases = loadJsonData<LoginTestCase[]>('fr02-login.json');

test.describe('FR-02: Login and Account Lockout', () => {
  for (const tc of testCases) {
    test(`${tc.id} [${tc.type}] - ${tc.title}`, async ({ page, request }) => {
      await page.goto(`${CONFIG.storefrontUrl}/login`);

      const emailInput = page.locator('form input').nth(0);
      const passwordInput = page.locator('form input').nth(1);
      const submitBtn = page.getByRole('button', { name: 'Sign In' });

      switch (tc.scenario) {
        case 'valid_login': {
          await emailInput.fill(tc.email!);
          await passwordInput.fill(tc.password!);
          await submitBtn.click();

          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          await expect(page.getByRole('button', { name: 'Thoát' })).toBeVisible();
          const token = await page.evaluate(() => localStorage.getItem('token'));
          expect(token).toBeTruthy();
          break;
        }

        case 'invalid_login': {
          await emailInput.fill(tc.email!);
          await passwordInput.fill(tc.password!);
          await submitBtn.click();

          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/login`);
          await expect(page.locator('.bg-red-100')).toContainText(tc.expectedError!);
          const token = await page.evaluate(() => localStorage.getItem('token'));
          expect(token).toBeNull();
          break;
        }

        case 'empty_fields': {
          await submitBtn.click();
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          const isValid = await emailInput.evaluate((el: HTMLInputElement) => el.checkValidity());
          expect(isValid).toBe(false);
          break;
        }

        case 'email_input_type': {
          await expect(emailInput).toHaveAttribute('type', tc.expectedType!);
          break;
        }

        case 'malformed_email_html5': {
          await emailInput.fill(tc.email!);
          await passwordInput.fill(tc.password!);
          const isEmailValid = await emailInput.evaluate((el: HTMLInputElement) => el.checkValidity());
          expect(isEmailValid).toBe(false);
          break;
        }

        case 'password_input_type': {
          await expect(passwordInput).toHaveAttribute('type', tc.expectedType!);
          break;
        }

        case 'heading_text': {
          await expect(page.locator('h2')).toContainText(tc.expectedHeading!, { ignoreCase: true });
          break;
        }

        case 'no_password_leak': {
          const response = await request.post(`${CONFIG.apiUrl}/login`, {
            data: { email: tc.email, password: tc.password },
          });
          expect(response.status()).toBe(200);
          const body = await response.json();
          expect(body.token).toBeTruthy();
          expect(body.user?.password).toBeUndefined();
          break;
        }

        case 'lockout_below_threshold': {
          const uniqueEmail = `lockout_below_${Date.now()}_${Math.floor(Math.random() * 1000)}@eshop.com`;
          const validPassword = 'ValidPass1!';
          const regRes = await request.post(`${CONFIG.apiUrl}/register`, {
            data: { name: 'Lockout Test', email: uniqueEmail, password: validPassword },
          });
          expect(regRes.status()).toBe(201);

          for (let i = 0; i < (tc.failedAttempts ?? 2); i++) {
            await emailInput.fill(uniqueEmail);
            await passwordInput.fill('WrongPass1!');
            await submitBtn.click();
            await expect(page.locator('.bg-red-100')).toBeVisible();
          }

          // After 2 failed attempts, valid password should still succeed per FR-02 (lockout starts at 3)
          await emailInput.fill(uniqueEmail);
          await passwordInput.fill(validPassword);
          await submitBtn.click();
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/`);
          break;
        }

        case 'lockout_at_threshold': {
          const uniqueEmail = `lockout_at_${Date.now()}_${Math.floor(Math.random() * 1000)}@eshop.com`;
          const validPassword = 'ValidPass1!';
          const regRes = await request.post(`${CONFIG.apiUrl}/register`, {
            data: { name: 'Lockout Test', email: uniqueEmail, password: validPassword },
          });
          expect(regRes.status()).toBe(201);

          for (let i = 0; i < (tc.failedAttempts ?? 3); i++) {
            await emailInput.fill(uniqueEmail);
            await passwordInput.fill('WrongPass1!');
            await submitBtn.click();
            await expect(page.locator('.bg-red-100')).toBeVisible();
          }

          // 4th attempt with valid password must be blocked due to 30s lockout
          const lockCheck = await request.post(`${CONFIG.apiUrl}/login`, {
            data: { email: uniqueEmail, password: validPassword },
          });
          expect([403, 429]).toContain(lockCheck.status());
          break;
        }
      }
    });
  }
});
