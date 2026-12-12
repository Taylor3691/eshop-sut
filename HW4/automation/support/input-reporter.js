// Playwright ghi cả OTP và mật khẩu demo vào tiêu đề bước nhập liệu.
// Giữ locator, vị trí mã nguồn và kết quả để đối chiếu với dữ liệu của ca.
export default class InputReporter {
  onStepEnd(test, result, step) {
    if (step.category === 'pw:api' && step.title.startsWith('Fill ')) {
      step.title = 'Nhập dữ liệu [đã che]';
    }
  }
}
