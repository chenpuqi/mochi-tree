/* =========================================================================
   Manual outline — the user traces the subject themselves with a pointer.
   The traced polygon is filled and given a contour so it reads as a cut-out.
   ========================================================================= */

export class ManualOutline {
  constructor(canvas, { contourColor = '#4aa3ff', contourWidth = 4 } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.contourColor = contourColor;
    this.contourWidth = contourWidth;

    this.points = [];
    this.baseImage = null;
    this.placement = null;
    this.onChange = null;

    this._bind();
  }

  /* Draw the source picture into the canvas and remember how it was placed
     so the traced points can be mapped back onto the original. */
  setImage(image) {
    this.baseImage = image;
    this.points = [];

    const cw = this.canvas.width;
    const ch = this.canvas.height;
    this.ctx.clearRect(0, 0, cw, ch);

    const sw = image.naturalWidth || image.width;
    const sh = image.naturalHeight || image.height;
    const scale = Math.min((cw * 0.86) / sw, (ch * 0.86) / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    this.placement = { scale, dx, dy, sw, sh };
    this.ctx.drawImage(image, dx, dy, dw, dh);
    this._emit();
  }

  /* --- pointer input --- */
  _bind() {
    const pos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * this.canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * this.canvas.height,
      };
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.canvas.setPointerCapture(e.pointerId);
      const p = pos(e);
      this.points.push(p);
      this._render();
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.canvas.hasPointerCapture(e.pointerId)) return;
      const p = pos(e);
      const last = this.points[this.points.length - 1];
      if (!last) return;
      // Interpolate so a fast drag still produces a smooth outline.
      const dist = Math.hypot(p.x - last.x, p.y - last.y);
      if (dist < 3) return;
      this.points.push(p);
      this._render();
    });
  }

  undo() {
    this.points.pop();
    this._render();
  }

  clear() {
    this.points = [];
    this._render();
  }

  get isClosed() {
    return this.points.length > 8;
  }

  /* --- rendering --- */
  _render() {
    const ctx = this.ctx;
    const cw = this.canvas.width;
    const ch = this.canvas.height;

    ctx.clearRect(0, 0, cw, ch);
    if (this.baseImage && this.placement) {
      const { dx, dy, scale, sw, sh } = this.placement;
      ctx.drawImage(this.baseImage, dx, dy, sw * scale, sh * scale);
    }

    if (this.points.length < 2) {
      this._emit();
      return;
    }

    const path = new Path2D();
    path.moveTo(this.points[0].x, this.points[0].y);
    for (let i = 1; i < this.points.length; i++) {
      path.lineTo(this.points[i].x, this.points[i].y);
    }
    path.closePath();

    // Show the filled region so the user can see what they are selecting.
    ctx.save();
    ctx.fillStyle = 'rgba(74, 163, 255, .28)';
    ctx.fill(path);
    ctx.strokeStyle = this.contourColor;
    ctx.lineWidth = this.contourWidth;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(path);
    ctx.restore();

    this._emit();
  }

  _emit() {
    if (this.onChange) this.onChange(this);
  }

  /* Produce the final cut-out at the original picture resolution. */
  export() {
    const src = this.baseImage;
    if (!src) return null;
    const sw = src.naturalWidth || src.width;
    const sh = src.naturalHeight || src.height;
    if (this.points.length < 3) {
      const plain = document.createElement('canvas');
      plain.width = sw;
      plain.height = sh;
      plain.getContext('2d').drawImage(src, 0, 0);
      return plain;
    }

    const out = document.createElement('canvas');
    out.width = sw;
    out.height = sh;
    const ctx = out.getContext('2d');
    ctx.drawImage(src, 0, 0);

    // Map the traced points back onto the source picture.
    const { scale, dx, dy } = this.placement;
    const mapped = this.points.map((p) => ({
      x: (p.x - dx) / scale,
      y: (p.y - dy) / scale,
    }));

    const path = new Path2D();
    path.moveTo(mapped[0].x, mapped[0].y);
    for (let i = 1; i < mapped.length; i++) path.lineTo(mapped[i].x, mapped[i].y);
    path.closePath();

    // Keep only what is inside the traced outline: the mask is opaque inside
    // the shape and transparent outside it.
    const mask = document.createElement('canvas');
    mask.width = sw;
    mask.height = sh;
    const mctx = mask.getContext('2d');
    mctx.clearRect(0, 0, sw, sh);
    mctx.fillStyle = '#fff';
    mctx.fill(path);

    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Draw the contour around the cut-out.
    ctx.save();
    ctx.strokeStyle = this.contourColor;
    ctx.lineWidth = this.contourWidth * (sw / this.canvas.width) * 1.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(path);
    ctx.restore();

    // Trim to the cut-out bounds.
    const bounds = this._boundsOf(mapped);
    if (!bounds) return out;
    const pad = 8;
    const sx = Math.max(0, Math.floor(bounds.minX - pad));
    const sy = Math.max(0, Math.floor(bounds.minY - pad));
    const cw = Math.min(sw - sx, Math.ceil(bounds.maxX - bounds.minX + pad * 2));
    const chh = Math.min(sh - sy, Math.ceil(bounds.maxY - bounds.minY + pad * 2));
    const trimmed = document.createElement('canvas');
    trimmed.width = cw;
    trimmed.height = chh;
    trimmed.getContext('2d').drawImage(out, sx, sy, cw, chh, 0, 0, cw, chh);
    return trimmed;
  }

  _boundsOf(pts) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    return maxX < minX ? null : { minX, minY, maxX, maxY };
  }
}
