(() => {
  const form = document.getElementById('dq-form');
  const review = document.getElementById('dq-review');
  const message = review.querySelector('textarea');
  const status = review.querySelector('[role=status]');
  const fields = form.elements;
  const mail = review.querySelector('.dq-mail');
  fields.phone.addEventListener('input', () => fields.phone.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const phone = fields.phone.value.replace(/[ .()\-]/g, '');
    if (!/^(?:0\d{9,10}|\+[1-9]\d{7,14})$/.test(phone)) {
      fields.phone.setCustomValidity('Nhập số điện thoại bắt đầu bằng 0 hoặc mã quốc gia như +84.');
      fields.phone.reportValidity();
      return;
    }
    const text = [
      'Chào DNY SPORT, tôi muốn nhận báo giá đặt may.',
      'Họ tên: ' + fields.customer.value.trim(),
      'Điện thoại / Zalo: ' + phone,
      ...(fields.email?.value.trim() ? ['Email: ' + fields.email.value.trim()] : []),
      'Số lượng: ' + fields.quantity.value,
      'Môn / Loại áo: ' + fields.sport.value,
      'Nơi nhận: ' + fields.city.value.trim(),
      'Nhu cầu: ' + (fields.notes.value.trim() || 'Cần tư vấn thêm'),
      'Tôi đồng ý để DNY SPORT liên hệ tư vấn và báo giá.'
    ].join('\r\n');
    message.value = text;
    mail.href = 'mailto:vanphong@dny.com.vn?subject=' + encodeURIComponent('Yêu cầu báo giá DNY SPORT') + '&body=' + encodeURIComponent(text);
    form.hidden = true;
    review.hidden = false;
    status.textContent = '';
    message.focus();
  });
  review.querySelector('.dq-options button').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      status.textContent = 'Đã sao chép. Bạn có thể dán nội dung vào Zalo.';
    } catch {
      message.focus();
      message.select();
      status.textContent = 'Hãy chọn Sao chép trên thiết bị của bạn.';
    }
  });
  review.querySelector('.dq-edit').addEventListener('click', () => {
    review.hidden = true;
    mail.removeAttribute('href');
    message.value = '';
    form.hidden = false;
    fields.customer.focus();
  });
  form.querySelector('button').disabled = false;
})();
