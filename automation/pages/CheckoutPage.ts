import { expect, Locator, Page } from '@playwright/test';
import { CONFIG } from '../utils/config';

export class CheckoutPage {
  readonly page: Page;
  readonly addToCartButtons: Locator;
  readonly cartLink: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly confirmOrderHeading: Locator;
  readonly orderItems: Locator;
  readonly totalAmountInput: Locator;
  readonly confirmCheckoutButton: Locator;
  readonly successHeading: Locator;
  readonly thankYouText: Locator;
  readonly backToHomeButton: Locator;
  readonly emptyCartText: Locator;
  readonly couponInput: Locator;
  readonly applyCouponButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButtons = page.getByRole('button', { name: 'Thêm vào giỏ' });
    this.cartLink = page.getByRole('link', { name: 'Giỏ hàng' });
    this.proceedToCheckoutButton = page.getByRole('button', { name: 'Tiến hành thanh toán' });
    this.confirmOrderHeading = page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' });
    this.orderItems = page
      .locator('div', { has: page.getByRole('heading', { name: 'Sản phẩm:' }) })
      .getByRole('listitem');
    this.totalAmountInput = page.getByRole('spinbutton');
    this.confirmCheckoutButton = page.getByRole('button', { name: 'Xác Nhận Thanh Toán' });
    this.successHeading = page.getByRole('heading', { name: 'Thanh toán thành công!' });
    this.thankYouText = page.getByText('Cảm ơn bạn đã mua sắm tại EShop.');
    this.backToHomeButton = page.getByRole('button', { name: 'Quay lại trang chủ' });
    this.emptyCartText = page.getByText('Giỏ hàng của bạn đang trống');
    this.couponInput = page.getByPlaceholder('Nhập mã giảm giá...');
    this.applyCouponButton = page.getByRole('button', { name: 'Áp dụng' });
  }

  async gotoHome(): Promise<void> {
    await this.page.goto(`${CONFIG.storefrontUrl}/`);
    await expect(this.addToCartButtons.first()).toBeVisible();
  }

  async gotoCheckoutDirectly(): Promise<void> {
    await this.page.goto(`${CONFIG.storefrontUrl}/checkout`);
  }

  async addProductsToCart(indices: number[]): Promise<void> {
    await expect(this.addToCartButtons.first()).toBeVisible();
    for (const idx of indices) {
      await this.addToCartButtons.nth(idx).click();
    }
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(`${CONFIG.storefrontUrl}/cart`);
  }

  async addProductsAndGoToCheckout(indices: number[]): Promise<void> {
    await this.addProductsToCart(indices);
    await this.openCart();
    await this.proceedToCheckoutButton.click();
    await expect(this.page).toHaveURL(`${CONFIG.storefrontUrl}/checkout`);
  }

  async clickAndCaptureDialog(button: Locator): Promise<string> {
    const dialogPromise = this.page.waitForEvent('dialog');
    const clickPromise = button.click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    await clickPromise;
    return message;
  }
}
