import type { APIRequestContext, Page } from '@playwright/test';

const accounts = {
  user: { email: 'test@eshop.com', password: 'Test1234!' },
  admin: { email: 'admin@eshop.com', password: 'Admin123!' },
};

const apiBaseUrl = 'http://localhost:3000';

export async function loginUserUI(page: Page, baseUrl = 'http://localhost:5173'): Promise<void> {
  await page.goto(new URL('/login', baseUrl).href);
  const form = page.locator('form');
  // The labels are siblings of their inputs and have no htmlFor association.
  await form.getByText('Username', { exact: true }).locator('..').getByRole('textbox').fill(accounts.user.email);
  await form.getByText('Mật khẩu', { exact: true }).locator('..').getByRole('textbox').fill(accounts.user.password);
  await form.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL(new URL('/', baseUrl).href);
  await page.getByRole('button', { name: 'Thoát' }).waitFor();
}

export async function loginAdminUI(page: Page, baseUrl = 'http://localhost:5174'): Promise<void> {
  await page.goto(new URL('/', baseUrl).href);
  await page.getByPlaceholder('Email').fill(accounts.admin.email);
  await page.getByPlaceholder('Password').fill(accounts.admin.password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.getByRole('heading', { name: 'EShop Admin', exact: true }).waitFor();
}

async function loginAPI(request: APIRequestContext, role: keyof typeof accounts, baseUrl: string): Promise<string> {
  const response = await request.post(new URL('/api/login', baseUrl).href, { data: accounts[role] });
  if (!response.ok()) {
    throw new Error(`Login failed for ${role}: HTTP ${response.status()}`);
  }

  const result: { token?: unknown; user?: { role?: string } } | null = await response.json();
  if (typeof result?.token !== 'string' || !result.token.trim() || result.user?.role !== role) {
    throw new Error(`Login response did not include a token for ${role}`);
  }
  return result.token;
}

export function loginUserAPI(request: APIRequestContext, baseUrl = apiBaseUrl): Promise<string> {
  return loginAPI(request, 'user', baseUrl);
}

export function loginAdminAPI(request: APIRequestContext, baseUrl = apiBaseUrl): Promise<string> {
  return loginAPI(request, 'admin', baseUrl);
}
