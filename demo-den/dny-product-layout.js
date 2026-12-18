(() => {
  const size = document.querySelector("[data-dny-size]");
  if (size) size.outerHTML = "<div class=\"sizebox\" id=\"goi-y-size\" tabindex=\"-1\"><!-- COMPONENT CHỌN SIZE -->\n        \n                <div class=\"size-suggestion-widget\"\n                                    style=\"margin: 20px 0; font-family: 'Be Vietnam Pro', sans-serif;\">\n\n                                    <div class=\"sz-gender-tabs\" style=\"display: flex; gap: 8px; margin-bottom: 12px; background:#161616; padding: 4px; border-radius:8px;;\">\n                                        <button id=\"szTabMale\" class=\"sz-tab active\" onclick=\"szSetGender('male')\" style=\"flex: 1; padding: 8px 0; border:none; border-radius:6px; background:#161616; box-shadow:0 1px 2px rgba(0,0,0,0.100); color:#f5f5f7; font-weight: 600; font-size: 14px; cursor: pointer; transition: all 0.2s;;\">Nam</button>\n                                        <button id=\"szTabFemale\" class=\"sz-tab\" onclick=\"szSetGender('female')\" style=\"flex: 1; padding: 8px 0; border:none; border-radius:6px; background:transparent; color:#ffbe00; font-weight: 500; font-size: 14px; cursor: pointer; transition: all 0.2s;;\">Nữ</button>\n                                        <button id=\"szTabKids\" class=\"sz-tab\" onclick=\"szSetGender('kids')\" style=\"flex: 1; padding: 8px 0; border:none; border-radius:6px; background:transparent; color:#ffbe00; font-weight: 500; font-size: 14px; cursor: pointer; transition: all 0.2s;;\">Trẻ em</button>\n                                    </div>\n\n                                    <div class=\"sz-row\">\n                                        <div class=\"sz-col\">\n                                            <label class=\"sz-label\">Chiều cao (cm) <span\n                                                    style=\"color:#f1645e;\">*</span></label>\n                                            <input type=\"text\" id=\"szHeight\" class=\"sz-input\" placeholder=\"172\">\n                                        </div>\n                                        <div class=\"sz-col\">\n                                            <label class=\"sz-label\">Cân nặng (kg) <span\n                                                    style=\"color:#f1645e;\">*</span></label>\n                                            <input type=\"text\" id=\"szWeight\" class=\"sz-input\" placeholder=\"68\">\n                                        </div>\n                                    </div>\n                                    <div class=\"sz-row\" style=\"margin-bottom:0;;\">\n                                        <button class=\"sz-btn\" type=\"button\" onclick=\"szSuggest()\">GỢI Ý SIZE</button>\n                                    </div>\n                                    <div id=\"szErr\" class=\"sz-error\">Vui lòng nhập chiều cao và cân nặng hợp lệ.</div>\n\n                                    <div id=\"szDefaultInfo\" class=\"sz-result-box\" style=\"display: block;;\">\n                                        <div class=\"sz-result-title\" style=\"color:#f5f5f7;;\">Kết quả gợi ý theo <strong\n                                                style=\"font-weight:600; color:#f5f5f7;;\">chiều cao & cân nặng</strong>\n                                            <span id=\"szGenderTitleDefault\">Size nam.</span>\n                                        </div>\n                                        <div class=\"sz-grid\">\n                                            <div class=\"sz-card\"\n                                                style=\"border:1px solid #333333; box-shadow:0 1px 3px rgba(0,0,0,0.050);;\">\n                                                <div class=\"sz-card-title\"><span class=\"sz-num\"\n                                                        style=\"background:#161616; color:#ffbe00;;\">1</span> <span\n                                                        style=\"color:#f5f5f7;;\">Size đề xuất</span></div>\n                                                <div class=\"sz-info\"\n                                                    style=\"font-size: 14px; margin-top: 8px; line-height: 1.5; color:#f5f5f7;;\">\n                                                    <strong style=\"color:#f5f5f7; font-weight: 700;;\">Size đề\n                                                        xuất</strong> là size chuẩn DNY chọn theo chiều cao cân nặng.\n                                                </div>\n                                            </div>\n                                            <div class=\"sz-card\"\n                                                style=\"border:1px solid #333333; box-shadow:0 1px 3px rgba(0,0,0,0.050);;\">\n                                                <div class=\"sz-card-title\"><span class=\"sz-num\"\n                                                        style=\"background:#161616; color:#ffbe00;;\">2</span> <span\n                                                        style=\"color:#f5f5f7;;\">Size tuỳ chỉnh</span></div>\n                                                <div class=\"sz-info\"\n                                                    style=\"font-size: 14px; margin-top: 8px; line-height: 1.5; color:#f5f5f7;;\">\n                                                    <strong style=\"color:#f5f5f7; font-weight: 700;;\">Size tùy\n                                                        chỉnh</strong> là size được tăng/ cắt lai để phù hợp nhất với\n                                                    chiều cao cân nặng <span style=\"color:#f1645e;;\">(có thể phát sinh\n                                                        thêm chi phí)</span>.\n                                                    <br><br><i style=\"color:#ffbe00; font-size:12px;;\">* Lưu ý: Một số rập đặc biệt không thể tăng cắt lai.</i>\n                                                </div>\n                                            </div>\n                                        </div>\n                                    </div>\n\n                                    <div id=\"szResult\" class=\"sz-result-box\">\n                                        <div class=\"sz-result-title\">Kết quả gợi ý theo <strong\n                                                style=\"font-weight:600;\">chiều cao & cân nặng</strong> <span id=\"szGenderTitleResult\">Size Nam.</span>\n                                        </div>\n                                        <div class=\"sz-grid\">\n                                            <div class=\"sz-card\">\n                                                <div class=\"sz-card-title\"><span class=\"sz-num\">1</span> Size đề xuất\n                                                </div>\n                                                <div\n                                                    style=\"display:flex; align-items:center; margin-top:5px; margin-bottom:8px;;\">\n                                                    <span>Size đề xuất: </span><span class=\"sz-badge\"\n                                                        id=\"szCodeMain\">2XL</span>\n                                                </div>\n                                                <div class=\"sz-info\">\n                                                    <span>Phân loại: </span><b id=\"szShape\">Dáng chuẩn (BMI\n                                                        19-24)</b><br>\n                                                    <span id=\"szBmiLine\"><span>BMI: </span><span id=\"szBmi\">23.0</span><br></span>\n                                                    <i id=\"szLogic\" style=\"display:block; margin-top:3px;;\">\"Cân đối,\n                                                        chọn size theo chiều cao.\"</i>\n                                                </div>\n                                            </div>\n                                            <div class=\"sz-card\">\n                                                <div class=\"sz-card-title\"><span class=\"sz-num\">2</span> Size tuỳ chỉnh\n                                                </div>\n                                                <div\n                                                    style=\"display:flex; align-items:center; margin-top:5px; margin-bottom:8px;;\">\n                                                    <span>Size tuỳ chỉnh: </span><span class=\"sz-badge\"\n                                                        id=\"szCodeCustom\">2XL</span>\n                                                </div>\n                                                <div class=\"sz-cut\" id=\"szCut\">Giữ nguyên</div>\n                                                <div class=\"sz-info\" id=\"szCutLogic\">Chiều dài áo tương đối phù hợp.\n                                                </div>\n                                            </div>\n                                        </div>\n                                        <div id=\"szNoteWrap\" style=\"margin-top:12px; font-size:14px; text-align:center;;\"></div>\n                                    </div>\n\n                                    <a href=\"https://dny.com.vn/size/Index.html\" target=\"_blank\" rel=\"noopener\"\n                                        class=\"sz-btn-secondary\"\n                                        style=\"display: block; text-align: center; text-decoration: none; box-sizing: border-box;;\">CHỌN\n                                        SIZE THEO BẢNG THÔNG SỐ</a>\n\n\n\n\n                                </div>\n                 <!-- KẾT THÚC COMPONENT CHỌN SIZE --></div>";
  const faq = document.querySelector("#faq");
  if (faq?.childElementCount === 1 && faq.querySelector(".tt_ml") && !faq.querySelector("a,img,details")) faq.innerHTML = "<section class=\"gs-faq\" aria-labelledby=\"gs-faq-title\">\r\n<h2 id=\"gs-faq-title\">Câu hỏi thường gặp</h2>\r\n<details><summary>&#193;o thiết kế tr&#234;n h&#236;nh rất đẹp, nhưng khi nhận h&#224;ng c&#243; giống mẫu kh&#244;ng?</summary><p>Đ&#226;y l&#224; điều nhiều kh&#225;ch h&#224;ng quan t&#226;m khi đặt đồng phục thiết kế ri&#234;ng. Tại DNY SPORT, kh&#225;ch h&#224;ng được trao đổi v&#224; x&#225;c nhận mẫu thiết kế trước khi sản xuất. Bạn n&#234;n kiểm tra kỹ m&#224;u sắc, họa tiết, logo v&#224; c&#225;c chi tiết để thống nhất phương &#225;n thực hiện.</p></details>\n<details><summary>T&#244;i sợ đặt &#225;o về kh&#244;ng vừa, DNY SPORT hỗ trợ chọn size như thế n&#224;o?</summary><p>Khi đặt đồng phục cho cả đội, việc lựa chọn k&#237;ch thước ph&#249; hợp với từng th&#224;nh vi&#234;n rất quan trọng. DNY SPORT hỗ trợ tư vấn size v&#224; nhờ bạn cung cấp số đo nếu cần để bạn c&#243; cơ sở tổng hợp k&#237;ch thước trước khi chốt đơn h&#224;ng.</p></details>\n<details><summary>T&#244;i chỉ c&#243; &#253; tưởng, kh&#244;ng biết thiết kế th&#236; c&#243; đặt &#225;o được kh&#244;ng?</summary><p>Ho&#224;n to&#224;n được! Bạn chỉ cần chia sẻ m&#224;u sắc y&#234;u th&#237;ch, phong c&#225;ch mong muốn hoặc gửi một v&#224;i h&#236;nh ảnh tham khảo. DNY SPORT sẽ trao đổi để ph&#225;t triển phương &#225;n thiết kế theo &#253; tưởng của bạn.</p></details></section>";
  (function arrange(){
  const article=document.querySelector('#details #chitiet');
  if(!article)return;
  const headings=Array.from(article.children).filter(node=>node.tagName==='H2');
  const sections=headings.map(heading=>{
    const section=document.createElement('section');
    section.className='gs-guide';
    heading.before(section);
    section.append(heading);
    while(section.nextElementSibling && section.nextElementSibling.tagName!=='H2')section.append(section.nextElementSibling);
    return section;
  });
  const prep=sections.find(section=>/thng_tin|thong_tin/.test(section.firstElementChild.id));
  prep?.querySelector(':scope > ul, :scope > ol')?.classList.add('dny-prep-list');
  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const title = clean(document.querySelector('.name_pro_de')?.textContent);
  const description = document.querySelector('.product-info .box_mota');
  const descriptionBox = description || document.querySelector('.box_mota');
  const originalName = clean(descriptionBox?.querySelector('h2,h3,strong')?.textContent);
  const shortName = originalName.split(/\s+[–—]\s+|\s+\(/)[0].trim();
  const namedDesign = shortName.match(/(?:^|\s)((?:[\p{Lu}\d][\p{Lu}\d-]*)(?:\s+[\p{Lu}\d][\p{Lu}\d-]*)*)$/u);
  const design = namedDesign?.[1] || shortName;
  const code = title.match(/\bDNY[-\s]+[A-Z0-9-]*\d[A-Z0-9-]*/i)?.[0];
  const labels = ['Mã sản phẩm', 'Tên thiết kế', 'Màu chủ đạo', 'Form áo', 'Cổ áo',
    'Chất liệu tham khảo', 'Công nghệ in', 'Tùy chỉnh'];
  const key = value => clean(value).toLocaleLowerCase('vi');
  const aliases = new Map(labels.map(label => [key(label), label]));
  for (const label of ['Chất liệu', 'Chất liệu vải', 'Loại vải']) aliases.set(key(label), labels[5]);
  for (const label of ['In ấn', 'Kỹ thuật in', 'Công nghệ in ấn']) aliases.set(key(label), labels[6]);
  const specs = sections.find(section => section.firstElementChild.id.startsWith('chi_tiet_'))
    || sections.find(section => Array.from(section.querySelectorAll('li')).some(li => /^Mã sản phẩm\s*:/i.test(clean(li.textContent))))
    || document.createElement('section');
  if (!specs.parentNode) {
    specs.className = 'gs-guide';
    specs.append(document.createElement('h2'));
    const toc = article.querySelector(':scope > .wap_ml');
    if (toc) toc.after(specs);
    else article.prepend(specs);
  }
  const heading = specs.firstElementChild;
  const original = Array.from(specs.children).slice(1);
  const list = original.find(el => el.matches('ul,ol') && el.querySelector('li'));
  const fields = new Map();
  const additional = document.createElement('dl');
  function appendRow(table, label, value) {
    const term = document.createElement('dt');
    const cell = document.createElement('dd');
    term.textContent = label;
    cell.append(value);
    table.append(term, cell);
  }
  for (const item of Array.from(list?.children || [])) {
    // Split at the first colon in the text while preserving fabric and manufacturer links.
    const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
    let node, label = '';
    while ((node = walker.nextNode())) {
      const colon = node.data.indexOf(':');
      if (colon < 0) { label += node.data; continue; }
      label = clean(label + node.data.slice(0, colon));
      const range = document.createRange();
      range.selectNodeContents(item);
      range.setStart(node, colon + 1);
      const value = range.cloneContents();
      const primary = aliases.get(key(label));
      if (primary && !fields.has(primary) && clean(value.textContent)) fields.set(primary, value);
      else appendRow(additional, label, value);
      item.remove();
      break;
    }
  }
  if (list && !list.children.length) list.remove();
  if (code && !fields.has(labels[0])) fields.set(labels[0], code);
  if (design && !fields.has(labels[1])) fields.set(labels[1], design);
  fields.set(labels[6], "In thăng hoa kỹ thuật số (Digital Sublimation Printing)");
  fields.set(labels[7], "Màu sắc, logo, tên đội, tên và số áo");
  const category = key(document.querySelector('.breadcrumb a[href*="danh-muc-"]')?.textContent);
  const productName = [category, design || code].filter(Boolean).join(' ') || title;
  heading.textContent = 'Thông số mẫu ' + productName;
  const content = document.createElement('div');
  content.className = 'gs-specs';
  const left = document.createElement('div');
  const table = document.createElement('dl');
  const fabrics = [
    [/mè.*hàn quốc/i,'vai-thun-me-han-quoc'], [/mè.*kim cương/i,'vai-thun-me-kim-cuong'],
    [/mè.*caro/i,'vai-thun-me-caro'], [/mè.*xuất khẩu/i,'vai-thun-me-xuat-khau'],
    [/lạnh.*4 chiều/i,'vai-thun-lanh-4-chieu'], [/thun lạnh/i,'vai-thun-lanh-cao-cap'],
    [/^(?:vải\s+)?(?:thun\s+)?(?:hạt\s+)?mè(?:\s+thái)?$/i,'vai-thun-me-thai'],
    [/cá sấu.*2 chiều/i,'vai-thun-poly-ca-sau-2-chieu'], [/cá sấu.*4 chiều/i,'vai-thun-poly-ca-sau-4-chieu'],
    [/poly.*2 da/i,'vai-thun-poly-2-da'], [/micro/i,'vai-du-micrro'], [/nỉ cào/i,'vai-ni-cao'],
    [/65\s*[/–-]\s*35/,'vai-thun-65-35'], [/100\s*%?\s*cotton/i,'vai-thun-100-cotton']
  ];
  function fabricLinks(value) {
    const result = document.createDocumentFragment();
    const existing = Array.from(value?.querySelectorAll('a[href]') || []);
    const names = clean(value?.textContent).replace(/[.\s]+$/, '').split(/\s*[,;]\s*/).filter(Boolean);
    if (!names.length) names.push('Tham khảo các loại vải thể thao');
    names.forEach((name, index) => {
      if (index) result.append(', ');
      const link = document.createElement('a');
      const source = existing.find(a => key(a.textContent) === key(name));
      const match = fabrics.find(([pattern]) => pattern.test(name));
      link.href = source?.getAttribute('href') || (match ? 'https://dny.com.vn/' + match[1] + '.html' : 'vai-thun-the-thao.html');
      link.textContent = name;
      result.append(link);
    });
    return result;
  }
  fields.set(labels[5], fabricLinks(fields.get(labels[5])));
  for (const label of labels) appendRow(table, label, fields.get(label) || 'Liên hệ tư vấn');
  left.append(table);
  const more = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Xem chi tiết may và sản xuất';
  more.append(summary);
  if (additional.children.length) more.append(additional);
  const media = document.createElement('figure');
  for (const el of original) {
    if (!el.isConnected) continue;
    if (el.matches('figure,img') || el.querySelector('img') || (media.children.length && el.matches('h3,figcaption'))) media.append(el);
    else more.append(el);
  }
  if (more.children.length > 1) left.append(more);
  if (!media.children.length) {
    const photo = document.querySelector('#mgMainImage');
    if (photo) {
      const image = document.createElement('img');
      image.src = photo.currentSrc || photo.src;
      image.alt = photo.alt || title;
      media.append(image);
    }
  }
  const caption = media.querySelector('h3');
  if (!media.querySelector('figcaption')) {
    const label = document.createElement('figcaption');
    label.textContent = clean(caption?.textContent) || (productName + ' – DNY SPORT.');
    if (caption) caption.replaceWith(label);
    else media.append(label);
  }
  const lead = descriptionBox?.querySelector('h2 + div, h2 + p, h3 + p');
  const emphasis = clean(lead?.querySelector('strong')?.textContent);
  const paragraph = document.createElement('p');
  paragraph.className = 'gs-intro';
  const bold = document.createElement('strong');
  bold.textContent = emphasis || originalName || productName;
  paragraph.append(bold);
  const leadText = clean(lead?.textContent);
  const rest = emphasis && leadText.startsWith(emphasis) ? leadText.slice(emphasis.length).trim() : leadText;
  const sentence = rest.match(/^[\s\S]*?[.!?](?:\s|$)/)?.[0] || rest;
  if (sentence) paragraph.append(' ' + sentence.trim());
  heading.after(paragraph);
  content.append(left, media);
  specs.append(content);
  // Keep the same lower article as the reference, retaining the original table-of-contents targets.
  const orderTemplate = document.createElement('template');
  orderTemplate.innerHTML = `<div class="gs-guide gs-order">
  <section class="gs-quote">
    <h2 id="bang_gi_dat_may_o_bng_chuyen_theo_yu_cau_thiet_ke">Nhận báo giá đặt may</h2>
    <p><strong>Đội bạn đã sẵn sàng sở hữu mẫu đồng phục mang dấu ấn riêng?</strong></p>
    <p>DNY SPORT nhận thiết kế và đặt may trang phục thể thao theo yêu cầu từ <strong>1 bộ</strong>, phục vụ khách hàng trên toàn quốc.</p>
    <p>Để được tư vấn sát nhu cầu, hãy gửi mã mẫu hoặc hình ảnh yêu thích, số lượng và nội dung in, chất liệu hoặc ngân sách dự kiến, cùng tỉnh/thành phố và ngày mong muốn nhận hàng.</p>
    <p class="gs-note">Giá được tư vấn theo cấu hình và số lượng thực tế. Thời gian nhận hàng dự kiến phụ thuộc tiến độ sản xuất và vận chuyển.</p>
    <div class="gs-actions">
      <a href="tel:+84909362079">GỌI 0909 362 079</a>
      <a href="https://zalo.me/0909362079" target="_blank" rel="noopener">NHẬN BÁO GIÁ QUA ZALO</a>
    </div>
  </section>
  <div class="gs-order-grid">
    <section>
      <h2 id="dny_sport_cam_ket_voi_khch_hng">Cam kết của DNY SPORT</h2>
      <ul><li>Giao đúng hẹn, đủ số lượng và đúng size.</li>
        <li>May đúng thiết kế đã duyệt, đúng chất liệu vải đã chọn.</li>
        <li>Đảm bảo chất lượng thành phẩm và độ sắc nét của hình in.</li></ul>
    </section>
    <section>
      <h2 id="loi_ch_khi_dat_may_o_bng_chuyen_theo_yu_cau_thiet_ke">Lợi ích khi đặt may riêng</h2>
      <ul><li>Được tư vấn kiểu dáng và chất liệu phù hợp với đội.</li>
        <li>Tự chọn màu áo, logo, hình in, kiểu chữ và số để tạo mẫu riêng.</li>
        <li>Chọn size cho từng thành viên, kể cả người cao lớn hoặc cần size ngoại cỡ.</li></ul>
    </section>
    <section>
      <h2 id="dny_sport_don_vi_tin_phong_trong_linh_vuc_dat_may_quan_o_bng_chuyen_theo_yu_cau_thiet_ke">Xưởng may DNY SPORT</h2>
      <p><a href="gioi-thieu-cong-ty.html">Công ty TNHH May Mặc Đạt Như Ý</a> có xưởng may, đội ngũ thiết kế chuyên ngành công nghệ may và thợ may lành nghề, đáp ứng cả đơn số lượng lớn.</p>
      <p><strong>Thời gian giao hàng:</strong> 5–7 ngày. Với đơn gấp, xưởng có thể hỗ trợ thiết kế, in và may trong 36 giờ. Liên hệ để xác nhận lịch cho đơn của bạn.</p>
      <p>DNY nhận đặt từ 1 bộ. Khi đội cần đặt bổ sung, giá mỗi áo giữ như đơn đầu tiên.</p>
    </section>
    <section>
      <h2 id="dny_sport_dong_hnh_cng_cc_shop_lm_nn_thuong_hieu_thoi_trang_ring_cho_shop_quan_o_the_thao">Đặt may cho thương hiệu của shop</h2>
      <p>Shop gửi mẫu thiết kế, logo, tên đội và số cần in trên áo, quần. Xưởng may theo mẫu và gắn nhãn cổ, dây cổ, mác hông do shop cung cấp.</p>
      <p>Thành phẩm có thể đóng gói bằng túi mang thương hiệu riêng của shop.</p>
      <a href="ly-do-chon-chung-toi.html">Tìm hiểu về hợp tác với DNY SPORT</a>
    </section>
  </div>
</div><div class="dny-related-categories"><p>Ngoài đặt may <span data-product-category></span> theo yêu cầu khách hàng, DNY SPORT nhận đặt may các loại <a href="index.html">quần áo thể thao</a> theo yêu cầu như sau.</p><ul><li><a href="./danh-muc-ao-hoodie.html">&#193;o hoodie</a></li>
<li><a href="./danh-muc-quan-ao-truot-patin.html">Quần &#225;o trượt patin</a></li>
<li><a href="./danh-muc-dong-phuc-ao-lop.html">Đồng phục &#225;o lớp</a></li>
<li><a href="./danh-muc-ao-game-thu-esport.html">&#193;o game thủ esport</a></li>
<li><a href="./danh-muc-ao-bowling.html">&#193;o bowling</a></li>
<li><a href="./danh-muc-ao-chong-nang.html">&#193;o chống nắng</a></li>
<li><a href="./danh-muc-ao-chay-bo.html">&#193;o chạy bộ</a></li>
<li><a href="./danh-muc-ao-bong-bau-duc.html">&#193;o b&#243;ng bầu dục</a></li>
<li><a href="./danh-muc-ao-cau-ca.html">&#193;o c&#226;u c&#225;</a></li>
<li><a href="./danh-muc-ao-bida.html">&#193;o bida</a></li>
<li><a href="./danh-muc-ao-bong-da.html">&#193;o b&#243;ng đ&#225;</a></li>
<li><a href="./danh-muc-ao-bong-ro.html">&#193;o b&#243;ng rổ</a></li>
<li><a href="./danh-muc-quan-ao-thu-mon.html">Quần &#225;o thủ m&#244;n</a></li>
<li><a href="https://dny.com.vn/quan-ao-trong-tai.html">Quần &#225;o trọng t&#224;i</a></li>
<li><a href="./danh-muc-ao-cau-long.html">&#193;o cầu l&#244;ng</a></li>
<li><a href="./danh-muc-ao-pickleball.html">&#193;o pickleball</a></li>
<li><a href="./danh-muc-ao-bong-chuyen.html">&#193;o b&#243;ng chuyền</a></li>
<li><a href="https://dny.com.vn/ao-tennis.html">&#193;o tennis</a></li>
<li><a href="./danh-muc-ao-bong-chay.html">&#193;o b&#243;ng ch&#224;y</a></li>
<li><a href="https://dny.com.vn/ao-bong-nem.html">&#193;o b&#243;ng n&#233;m</a></li>
<li><a href="./danh-muc-ao-polo-t-shirt.html">&#193;o polo – &#193;o T-shirt</a></li>
<li><a href="https://dny.com.vn/ao-runner.html">&#193;o runner</a></li>
<li><a href="./danh-muc-ao-cua-ro-xe-dap.html">&#193;o cua-rơ xe đạp</a></li>
<li><a href="https://dny.com.vn/ao-dien-kinh.html">&#193;o điền kinh</a></li>
<li><a href="./danh-muc-ao-tap-gym.html">Quần tập Gym</a></li>
<li><a href="./danh-muc-ao-khoac.html">&#193;o kho&#225;c</a></li>
<li><a href="./danh-muc-quan-muay-thai.html">Quần Muay Thai</a></li>
<li><a href="https://dny.com.vn/quan-vay-tennis.html">Quần/V&#225;y tennis</a></li>
<li><a href="./danh-muc-dong-phuc-hoc-sinh.html">Đồng phục học sinh</a></li>
<li><a href="https://dny.com.vn/dong-phuc-cong-so.html">Đồng phục c&#244;ng sở</a></li></ul></div>`;
  const lower = orderTemplate.content;
  const newHeadings = Array.from(lower.querySelectorAll('h2'));
  const prefixes = [/^bang_gi/, /^(dny_sport_cam|cam_ket)/, /^loi_ch/, /^dny_sport_don/, /^dny_sport_dong/];
  const oldSections = prefixes.map(pattern => sections.find(section => section !== specs && pattern.test(section.firstElementChild.id)));
  newHeadings[0].textContent += ' ' + productName;
  newHeadings.forEach((heading, i) => {
    const previous = oldSections[i]?.firstElementChild;
    heading.id = previous?.id || 'dny-order-' + i;
    for (const link of article.querySelectorAll('.mucluc a[title]')) {
      if (link.title === '#' + heading.id) link.textContent = heading.textContent;
    }
  });
  const related = lower.querySelector('.dny-related-categories');
  related.querySelector('[data-product-category]').textContent = category || 'trang phục thể thao';
  const firstOld = oldSections.find(Boolean);
  if (firstOld) {
    // Legacy articles sometimes use extra headings inside the order or shop copy.
    const firstIndex = sections.indexOf(firstOld);
    for (const section of sections.slice(firstIndex)) {
      if (section !== specs) section.remove();
    }
  }
  article.append(lower);
})();
})();
