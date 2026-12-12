import { test, expect } from '@playwright/test';
import { CONFIG } from '../utils/config';
import { loadJsonData } from '../utils/dataLoader';
import { LoginPage } from '../pages/LoginPage';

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
      const loginPage = new LoginPage(page);
      await loginPage.goto();

      switch (tc.scenario) {
        case 'valid_login': {
          await loginPage.login(tc.email!, tc.password!);

          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          await expect(loginPage.logoutButton).toBeVisible();
          const token = await page.evaluate(() => localStorage.getItem('token'));
          expect(token).toBeTruthy();
          break;
        }

        case 'invalid_login': {
          await loginPage.fillCredentials(tc.email!, tc.password!);
          const loginRes = await loginPage.submitAndWaitForLoginResponse();
          expect(loginRes.status()).toBe(401);

          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/login`);
          await expect(loginPage.errorAlert).toBeVisible();
          await expect(loginPage.errorAlert).toContainText(tc.expectedError!);
          const token = await page.evaluate(() => localStorage.getItem('token'));
          expect(token).toBeNull();
          break;
        }

        case 'empty_fields': {
          await loginPage.submit();
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          const isValid = await loginPage.emailInput.evaluate((el: HTMLInputElement) =>
            el.checkValidity()
          );
          expect(isValid).toBe(false);
          break;
        }

        case 'email_input_type': {
          await expect(loginPage.emailInput).toHaveAttribute('type', tc.expectedType!);
          break;
        }

        case 'malformed_email_html5': {
          await loginPage.fillCredentials(tc.email!, tc.password!);
          const isEmailValid = await loginPage.emailInput.evaluate((el: HTMLInputElement) =>
            el.checkValidity()
          );
          expect(isEmailValid).toBe(false);
          break;
        }

        case 'password_input_type': {
          await expect(loginPage.passwordInput).toHaveAttribute('type', tc.expectedType!);
          break;
        }

        case 'heading_text': {
          await expect(loginPage.heading).toContainText(tc.expectedHeading!, {
            ignoreCase: true,
          });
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
          // EShop backend returns HTTP 200 on POST /api/register (accept 200/201 for setup)
          expect([200, 201]).toContain(regRes.status());

          for (let i = 0; i < (tc.failedAttempts ?? 2); i++) {
            await loginPage.fillCredentials(uniqueEmail, 'WrongPass1!');
            const failRes = await loginPage.submitAndWaitForLoginResponse();
            expect(failRes.status()).toBe(401);
            await expect(loginPage.errorAlert).toBeVisible();
          }

          // After 2 failed attempts, valid password must still succeed per FR-02 (lockout starts at 3)
          await loginPage.fillCredentials(uniqueEmail, validPassword);
          const finalRes = await loginPage.submitAndWaitForLoginResponse();
          expect(finalRes.status()).toBe(200);
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}/`);
          break;
        }

        case 'lockout_at_threshold': {
          const uniqueEmail = `lockout_at_${Date.now()}_${Math.floor(Math.random() * 1000)}@eshop.com`;
          const validPassword = 'ValidPass1!';
          const regRes = await request.post(`${CONFIG.apiUrl}/register`, {
            data: { name: 'Lockout Test', email: uniqueEmail, password: validPassword },
          });
          // EShop backend returns HTTP 200 on POST /api/register (accept 200/201 for setup)
          expect([200, 201]).toContain(regRes.status());

          for (let i = 0; i < (tc.failedAttempts ?? 3); i++) {
            await loginPage.fillCredentials(uniqueEmail, 'WrongPass1!');
            await loginPage.submitAndWaitForLoginResponse();
            await expect(loginPage.errorAlert).toBeVisible();
          }

          // 4th attempt with valid password must be blocked due to 30s lockout
          const lockCheck = await request.post(`${CONFIG.apiUrl}/login`, {
            data: { email: uniqueEmail, password: validPassword },
          });
          expect([403, 429]).toContain(lockCheck.status());
          break;
        }

        case 'empty_password_only': {
          await loginPage.emailInput.fill(tc.email!);
          await loginPage.submit();
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);
          const isPasswordValid = await loginPage.passwordInput.evaluate(
            (el: HTMLInputElement) => el.checkValidity()
          );
          expect(isPasswordValid).toBe(false);
          break;
        }

        case 'jwt_session_persistence': {
          await loginPage.login(tc.email!, tc.password!);
          await expect(page).toHaveURL(`${CONFIG.storefrontUrl}${tc.expectedUrl}`);

          const token = await page.evaluate(() => localStorage.getItem('token'));
          expect(token).toMatch(/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/);

          await page.reload();
          await expect(loginPage.logoutButton).toBeVisible();
          break;
        }

        case 'lockout_ui_message': {
          const uniqueEmail = `lockout_ui_${Date.now()}_${Math.floor(Math.random() * 1000)}@eshop.com`;
          const validPassword = 'ValidPass1!';
          const regRes = await request.post(`${CONFIG.apiUrl}/register`, {
            data: { name: 'Lockout UI Test', email: uniqueEmail, password: validPassword },
          });
          expect([200, 201]).toContain(regRes.status());

          for (let i = 0; i < (tc.failedAttempts ?? 3); i++) {
            await loginPage.fillCredentials(uniqueEmail, 'WrongPass1!');
            await loginPage.submitAndWaitForLoginResponse();
          }

          // Account is now locked; submitting again via UI should show lockout feedback
          await loginPage.fillCredentials(uniqueEmail, validPassword);
          const lockedRes = await loginPage.submitAndWaitForLoginResponse();
          expect([403, 429]).toContain(lockedRes.status());
          await expect(loginPage.errorAlert).toContainText(tc.expectedError!, {
            ignoreCase: true,
          });
          break;
        }
      }
    });
  }
});
