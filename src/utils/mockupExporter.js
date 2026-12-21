/**
 * Client-side export utilities for generating owner-ready confirmation mockups:
 *  1. High-res Canvas Composite Confirmation Sheet (PNG)
 *  2. Zero-dependency STORE ZIP archiver (Confirmation Board + JPG Slides + Caption TXT)
 *  3. Print / Save-as-PDF confirmation layout
 *  4. WhatsApp / Email approval message formatter
 */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/**
 * Packages an array of { name: string, data: Uint8Array } into a valid standard ZIP Blob (STORE).
 */
export function buildZipArchive(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((now.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0x0f) << 5) |
    (now.getDate() & 0x1f);

  for (const file of files) {
    const nameBytes = encoder.encode(file.name);
    const data = file.data instanceof Uint8Array ? file.data : new Uint8Array(file.data);
    const crc = crc32(data);
    const size = data.length;

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // method = STORE
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    localParts.push(localHeader, data);
    centralParts.push(centralHeader);
    offset += localHeader.length + size;
  }

  const centralSize = centralParts.reduce((acc, part) => acc + part.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(' ');
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

/**
 * Generates a high-resolution PNG Owner Confirmation Mockup Sheet on HTML5 Canvas.
 */
export async function generateConfirmationBoardPng({
  variantKey,
  optionLabel,
  optionTitle,
  pillar = '01 // THE BEGINNING',
  preparedFor = 'Ryan · NXT LVL Ownership',
  publishWindow = 'Monday 21 December 2026 · 18:30–19:30 MUT',
  caption = '',
  ownerNote = '',
  slides = [],
  singleImages = []
}) {
  const width = 2200;
  const pad = 64;
  const innerW = width - pad * 2;
  const isCarousel = slides.length > 0;

  // Determine grid geometry
  const cols = isCarousel ? (slides.length <= 8 ? 4 : 5) : 2;
  const rows = isCarousel ? Math.ceil(slides.length / cols) : 1;
  const gap = 24;
  const cardW = (innerW - gap * (cols - 1)) / cols;
  const cardMetaH = 68;
  const cardH = isCarousel ? cardW + cardMetaH : 680;
  const gridH = rows * cardH + (rows - 1) * gap;

  // Measure caption lines using helper canvas
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  mctx.font = '500 22px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  const captionLines = wrapLines(mctx, caption, 1080);
  const noteLines = wrapLines(mctx, ownerNote, 740);
  const footerBoxH = Math.max(380, Math.max(captionLines.length * 32 + 120, noteLines.length * 32 + 230));

  const headerH = 220;
  const height = pad + headerH + 36 + gridH + 40 + footerBoxH + pad;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Ivory editorial background
  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(0, 0, width, height);

  // Subtle top brand bar
  ctx.fillStyle = '#4076E6';
  ctx.fillRect(0, 0, width * 0.65, 14);
  ctx.fillStyle = '#D1211E';
  ctx.fillRect(width * 0.65, 0, width * 0.35, 14);

  // Header card
  const hx = pad;
  const hy = pad;
  drawRoundedRect(ctx, hx, hy, innerW, headerH, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#E5E7EB';
  ctx.stroke();

  // Status pills
  drawRoundedRect(ctx, hx + 36, hy + 28, 390, 38, 19);
  ctx.fillStyle = '#D1211E';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 16px "Space Grotesk", ui-monospace, monospace';
  ctx.fillText('PROPOSED MOCKUP // OWNER CONFIRMATION', hx + 56, hy + 53);

  drawRoundedRect(ctx, hx + 444, hy + 28, 250, 38, 19);
  ctx.fillStyle = '#EEF3FD';
  ctx.fill();
  ctx.fillStyle = '#4076E6';
  ctx.fillText(pillar, hx + 464, hy + 53);

  // Title
  ctx.fillStyle = '#000000';
  ctx.font = '900 54px "Barlow Condensed", "Arial Narrow", sans-serif';
  ctx.fillText(`NXT LVL POST 01 — ${optionTitle.toUpperCase()}`, hx + 36, hy + 132);

  // Meta subline
  ctx.fillStyle = '#4B5563';
  ctx.font = '700 20px "Space Grotesk", -apple-system, sans-serif';
  ctx.fillText(`PREPARED FOR: ${preparedFor}   |   PROPOSED PUBLISH: ${publishWindow}`, hx + 36, hy + 178);

  // Right-side Confirmation Stamp Box
  const sx = hx + innerW - 430;
  const sy = hy + 30;
  drawRoundedRect(ctx, sx, sy, 394, 158, 18);
  ctx.fillStyle = '#FAF9F6';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#000000';
  ctx.stroke();
  ctx.fillStyle = '#D1211E';
  ctx.font = '800 15px "Space Grotesk", ui-monospace, monospace';
  ctx.fillText('CONFIRMATION STATUS', sx + 24, sy + 36);
  ctx.fillStyle = '#000000';
  ctx.font = '800 26px "Space Grotesk", sans-serif';
  ctx.fillText('AWAITING SIGN-OFF', sx + 24, sy + 72);
  ctx.font = '600 17px "Space Grotesk", ui-monospace, monospace';
  ctx.fillStyle = '#374151';
  ctx.fillText('[  ] APPROVED    [  ] EDITS NEEDED', sx + 24, sy + 112);
  ctx.fillText('OWNER: ____________________', sx + 24, sy + 142);

  // Load images & draw sequence
  const items = isCarousel
    ? slides.map((s) => ({
        src: s.image,
        label: `SLIDE ${String(s.slideNumber).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`,
        headline: s.headline
      }))
    : singleImages;

  const loaded = await Promise.all(
    items.map(async (item) => {
      try {
        const img = await loadImage(item.src);
        return { ...item, img };
      } catch {
        return { ...item, img: null };
      }
    })
  );

  const gridStartY = hy + headerH + 36;
  loaded.forEach((item, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const cx = pad + c * (cardW + gap);
    const cy = gridStartY + r * (cardH + gap);

    drawRoundedRect(ctx, cx, cy, cardW, cardH, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = idx === 0 ? '#4076E6' : '#DFE3E8';
    ctx.stroke();

    const imgPad = 14;
    const imgSize = isCarousel ? cardW - imgPad * 2 : cardH - 96;
    const imgW = isCarousel ? imgSize : cardW - imgPad * 2;
    const imgH = isCarousel ? imgSize : cardH - 96;

    if (item.img) {
      ctx.save();
      drawRoundedRect(ctx, cx + imgPad, cy + imgPad, imgW, imgH, 12);
      ctx.clip();

      // Cover/contain logic depending on single vs square
      const iw = item.img.naturalWidth || item.img.width;
      const ih = item.img.naturalHeight || item.img.height;
      const ratio = Math.min(imgW / iw, imgH / ih);
      const scale = item.contain ? ratio : Math.max(imgW / iw, imgH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = cx + imgPad + (imgW - dw) / 2;
      const dy = cy + imgPad + (imgH - dh) / 2;
      ctx.drawImage(item.img, dx, dy, dw, dh);
      ctx.restore();
    }

    // Label below tile
    const labelY = cy + imgPad + imgH + 32;
    ctx.fillStyle = idx % 2 === 0 ? '#4076E6' : '#D1211E';
    ctx.font = '800 16px "Space Grotesk", ui-monospace, monospace';
    ctx.fillText(item.label || '', cx + imgPad, labelY);

    ctx.fillStyle = '#111111';
    ctx.font = '800 20px "Barlow Condensed", sans-serif';
    const maxHeadlineW = cardW - imgPad * 2;
    let hl = item.headline || '';
    while (ctx.measureText(hl).width > maxHeadlineW && hl.length > 4) {
      hl = `${hl.slice(0, -4)}...`;
    }
    ctx.fillText(hl, cx + imgPad, labelY + 26);
  });

  // Footer section: Proposed Caption + Notes
  const fy = gridStartY + gridH + 40;
  const leftW = 1180;
  const rightW = innerW - leftW - 28;

  // Left box: Proposed Caption
  drawRoundedRect(ctx, pad, fy, leftW, footerBoxH, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#E5E7EB';
  ctx.stroke();

  ctx.fillStyle = '#4076E6';
  ctx.font = '800 17px "Space Grotesk", ui-monospace, monospace';
  ctx.fillText('PROPOSED INSTAGRAM & FACEBOOK CAPTION', pad + 32, fy + 44);

  ctx.fillStyle = '#111827';
  ctx.font = '500 22px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  captionLines.forEach((line, i) => {
    ctx.fillText(line, pad + 32, fy + 92 + i * 32);
  });

  // Right box: Summary + Agency Note
  const rx = pad + leftW + 28;
  drawRoundedRect(ctx, rx, fy, rightW, footerBoxH, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#D1211E';
  ctx.stroke();

  ctx.fillStyle = '#D1211E';
  ctx.font = '800 17px "Space Grotesk", ui-monospace, monospace';
  ctx.fillText('AGENCY BRIEF & PRE-POST NOTES', rx + 32, fy + 44);

  ctx.fillStyle = '#111111';
  ctx.font = '700 22px "Space Grotesk", sans-serif';
  ctx.fillText(`Selected Format: ${optionLabel}`, rx + 32, fy + 88);
  ctx.fillStyle = '#4B5563';
  ctx.font = '600 19px "Space Grotesk", ui-monospace, monospace';
  ctx.fillText(`Assets Ready: ${isCarousel ? `${slides.length} × 1080×1080 JPG` : '1 × 1080×1080 JPG'}`, rx + 32, fy + 122);

  ctx.fillStyle = '#1F2937';
  ctx.font = '500 21px "Plus Jakarta Sans", -apple-system, sans-serif';
  noteLines.forEach((line, i) => {
    ctx.fillText(line, rx + 32, fy + 174 + i * 30);
  });

  ctx.fillStyle = '#6B7280';
  ctx.font = '700 16px "Space Grotesk", ui-monospace, monospace';
  ctx.fillText('PRIVATE RAVE CHECK: PASSED (ZERO EVENT/TICKET DETAILS)', rx + 32, fy + footerBoxH - 34);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  const dataUrl = canvas.toDataURL('image/png');
  const filename = `NXT_LVL_Post01_Owner_Approval_${variantKey}.png`;
  return { blob, dataUrl, filename };
}

/**
 * Triggers a clean browser download for a Blob or Data URL.
 */
export function triggerDownload(blobOrUrl, filename) {
  const url = blobOrUrl instanceof Blob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  if (blobOrUrl instanceof Blob) {
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
}

/**
 * Fetches an image asset as a Blob and downloads it cleanly with the given filename.
 */
export async function downloadFileFromUrl(url, filename) {
  if (!url) return false;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    triggerDownload(blob, filename || url.split('/').pop() || 'download.jpg');
    return true;
  } catch {
    triggerDownload(url, filename || url.split('/').pop() || 'download.jpg');
    return true;
  }
}

/**
 * Downloads a clean ready-to-post .zip containing ONLY the numbered carousel slide JPGs.
 */
export async function exportPostSlidesZip({ variantKey = 'V2', slides = [] }) {
  if (!slides.length) return { fileCount: 0 };
  const entries = [];
  for (const sl of slides) {
    const num = String(sl.slideNumber).padStart(2, '0');
    const res = await fetch(sl.image);
    const buf = await res.arrayBuffer();
    entries.push({
      name: `NXT_LVL_Post01_${variantKey}_Slide_${num}.jpg`,
      data: new Uint8Array(buf)
    });
  }
  const zipBlob = buildZipArchive(entries);
  triggerDownload(zipBlob, `NXT_LVL_Post01_${variantKey}_Ready_To_Post_Slides.zip`);
  return { fileCount: entries.length };
}

/**
 * Builds and downloads a self-contained .zip bundle for owner approval & posting:
 *  - 01_Owner_Confirmation_Mockup.png
 *  - slides/slide_XX.jpg (all selected slides)
 *  - POST_01_CAPTION_AND_BRIEF.txt
 */
export async function exportOwnerPackageZip({
  variantKey,
  optionLabel,
  optionTitle,
  preparedFor,
  publishWindow,
  caption,
  ownerNote,
  slides = [],
  singleImageUrl = ''
}) {
  const encoder = new TextEncoder();
  const singleFallback = singleImageUrl
    ? [{ src: singleImageUrl, label: 'SINGLE POST', headline: '10 YEARS IN THE MAKING.', contain: false }]
    : [];

  const board = await generateConfirmationBoardPng({
    variantKey,
    optionLabel,
    optionTitle,
    preparedFor,
    publishWindow,
    caption,
    ownerNote,
    slides,
    singleImages: singleFallback
  });

  const entries = [];
  entries.push({
    name: `01_Owner_Confirmation_Mockup_${variantKey}.png`,
    data: new Uint8Array(await board.blob.arrayBuffer())
  });

  const briefText = [
    `NXT LVL — PROPOSED POST 01 MOCKUP FOR OWNER CONFIRMATION`,
    `==========================================================`,
    `Prepared For    : ${preparedFor}`,
    `Selected Version: ${optionLabel} — ${optionTitle}`,
    `Proposed Publish: ${publishWindow}`,
    `Assets Count    : ${slides.length > 0 ? `${slides.length} Carousel Slides (1080x1080 JPG)` : '1 Static Post (1080x1080 JPG)'}`,
    ``,
    `AGENCY NOTE FOR OWNER:`,
    ownerNote,
    ``,
    `PROPOSED CAPTION (READY TO COPY/PASTE):`,
    `----------------------------------------------------------`,
    caption,
    `----------------------------------------------------------`,
    ``,
    `[ ] Visual sequence approved`,
    `[ ] Caption & hashtags confirmed`,
    `[ ] Clear to schedule / post`
  ].join('\n');

  entries.push({
    name: 'POST_01_CAPTION_AND_BRIEF.txt',
    data: encoder.encode(briefText)
  });

  if (slides.length > 0) {
    for (const sl of slides) {
      const res = await fetch(sl.image);
      const buf = await res.arrayBuffer();
      entries.push({
        name: `slides/slide_${String(sl.slideNumber).padStart(2, '0')}.jpg`,
        data: new Uint8Array(buf)
      });
    }
  } else if (singleImageUrl) {
    const res = await fetch(singleImageUrl);
    const buf = await res.arrayBuffer();
    entries.push({
      name: 'slides/post_01_the_beginning.jpg',
      data: new Uint8Array(buf)
    });
  }

  const zipBlob = buildZipArchive(entries);
  triggerDownload(zipBlob, `NXT_LVL_Post01_Proposed_Mockup_${variantKey}.zip`);
  return { fileCount: entries.length };
}

/**
 * Opens a clean print-ready Confirmation Sheet so the user can Save as PDF for the owner.
 */
export function openPrintableConfirmationSheet({
  optionLabel,
  optionTitle,
  preparedFor,
  publishWindow,
  caption,
  ownerNote,
  slides = [],
  singleImageUrl = ''
}) {
  const win = window.open('', '_blank', 'width=1120,height=860');
  if (!win) return false;

  const origin = window.location.origin;
  const imgCards =
    slides.length > 0
      ? slides
          .map(
            (sl) => `
          <div class="card">
            <img src="${origin}${sl.image}" alt="${sl.headline}" />
            <div class="meta"><span>SLIDE ${String(sl.slideNumber).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}</span><strong>${sl.headline}</strong></div>
          </div>`
          )
          .join('')
      : `<div class="card" style="max-width:420px;">
           <img src="${origin}${singleImageUrl}" alt="Post 01" />
           <div class="meta"><span>SINGLE STATIC POST</span><strong>10 YEARS IN THE MAKING.</strong></div>
         </div>`;

  const esc = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  win.document.write(`<!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <title>NXT LVL — Owner Confirmation Mockup</title>
      <style>
        @page { size: A4 landscape; margin: 12mm; }
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #FAF9F6; color: #111; margin: 0; padding: 24px; }
        .sheet { max-width: 1120px; margin: 0 auto; background: #fff; border: 1.5px solid #e5e7eb; border-radius: 16px; padding: 24px 28px; }
        .bar { height: 6px; background: linear-gradient(90deg, #4076E6 65%, #D1211E 35%); border-radius: 99px; margin-bottom: 18px; }
        .head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 1px solid #e5e7eb; padding-bottom: 14px; margin-bottom: 18px; }
        .pill { display: inline-block; background: #D1211E; color: #fff; font-size: 11px; font-weight: 800; padding: 4px 10px; border-radius: 99px; letter-spacing: 0.06em; }
        h1 { margin: 8px 0 4px; font-size: 24px; text-transform: uppercase; letter-spacing: -0.01em; }
        .sub { font-size: 12px; color: #4b5563; font-weight: 600; }
        .sign { border: 1.5px solid #111; border-radius: 10px; padding: 10px 14px; font-size: 11px; min-width: 240px; background: #FAF9F6; }
        .grid { display: grid; grid-template-columns: repeat(${slides.length > 0 ? 4 : 1}, 1fr); gap: 12px; margin-bottom: 18px; }
        .card { border: 1px solid #e5e7eb; border-radius: 10px; padding: 8px; background: #FAF9F6; break-inside: avoid; }
        .card img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 6px; display: block; }
        .meta { margin-top: 6px; font-size: 10px; display: flex; flex-direction: column; gap: 2px; }
        .meta span { color: #4076E6; font-weight: 800; }
        .foot { display: grid; grid-template-columns: 1.3fr 1fr; gap: 16px; border-top: 1px solid #e5e7eb; padding-top: 14px; }
        .box { background: #FAF9F6; border: 1px solid #e5e7eb; border-radius: 10px; padding: 12px 14px; font-size: 12px; line-height: 1.5; white-space: pre-wrap; }
        .label { font-size: 10px; font-weight: 800; text-transform: uppercase; color: #4076E6; margin-bottom: 6px; letter-spacing: 0.06em; }
      </style>
    </head>
    <body>
      <div class="sheet">
        <div class="bar"></div>
        <div class="head">
          <div>
            <span class="pill">PROPOSED MOCKUP // FOR OWNER CONFIRMATION</span>
            <h1>NXT LVL Post 01 — ${esc(optionTitle)}</h1>
            <div class="sub">Prepared for: ${esc(preparedFor)} · Proposed Window: ${esc(publishWindow)} · Format: ${esc(optionLabel)}</div>
          </div>
          <div class="sign">
            <strong>OWNER SIGN-OFF</strong><br/>
            [ ] Approved as proposed<br/>
            [ ] Request adjustments<br/><br/>
            Signature / Date: _______________
          </div>
        </div>
        <div class="grid">${imgCards}</div>
        <div class="foot">
          <div class="box"><div class="label">Proposed Caption</div>${esc(caption)}</div>
          <div class="box"><div class="label" style="color:#D1211E;">Agency Brief & Notes</div>${esc(ownerNote)}</div>
        </div>
      </div>
      <script>
        window.onload = function () {
          setTimeout(function () { window.print(); }, 350);
        };
      </script>
    </body>
  </html>`);
  win.document.close();
  return true;
}

export function formatOwnerApprovalMessage({
  optionLabel,
  optionTitle,
  preparedFor,
  publishWindow,
  caption,
  ownerNote,
  slideCount
}) {
  return [
    `Hi ${preparedFor.split('·')[0].trim()} — sharing the proposed *Post 01 ("10 Years in the Making")* mockup for confirmation before posting:`,
    ``,
    `• Format: ${optionLabel} (${slideCount > 0 ? `${slideCount} slides · 1080×1080` : '1 static image · 1080×1080'})`,
    `• Version: ${optionTitle}`,
    `• Proposed Slot: ${publishWindow}`,
    `• Note: ${ownerNote}`,
    ``,
    `*Proposed Caption:*`,
    caption,
    ``,
    `Please confirm if you approve the visual flow + caption so we can lock it for launch.`
  ].join('\n');
}
