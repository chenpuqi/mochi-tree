import { ManualOutline } from './outline.js';
const { t, initLang, initLangByIp } = window.MochiI18n;

/* =========================================================================
   Picture picker
   - pick a local picture
   - trace the subject by hand, the traced shape becomes the ornament
   Used both on first load and from the "挂载照片" button.
   ========================================================================= */

const overlay = document.getElementById('pickOverlay');
const preview = document.querySelector('.pick-preview');
const previewCanvas = document.getElementById('pickPreviewCanvas');
const startBtn = document.getElementById('pickStart');
const skipBtn = document.getElementById('pickSkip');
const fileInput = document.getElementById('pickFile');
const uploadLabel = document.getElementById('pickUploadLabel');
const uploadStatus = document.getElementById('uploadStatus');
const undoBtn = document.getElementById('pickUndo');
const clearBtn = document.getElementById('pickClear');

let pendingCanvas = null;
let pendingImage = null;

/* ---------- manual tracing ---------- */
const outlineTool = new ManualOutline(previewCanvas, {
  contourColor: '#4aa3ff',
  contourWidth: 4,
});

outlineTool.onChange = () => {
  const n = outlineTool.points.length;
  if (n < 3) {
    uploadStatus.className = 'pick-status';
    uploadStatus.textContent = t('pick.hint.trace');
    pendingCanvas = null;
    startBtn.disabled = true;
    return;
  }
  uploadStatus.className = 'pick-status ok';
  uploadStatus.textContent = t('pick.hint.traceDone', { n });
  pendingCanvas = outlineTool.export();
  startBtn.disabled = false;
};

/* ---------- picture handling ---------- */
function handleFile(file) {
  if (!file) return;
  uploadStatus.className = 'pick-status';
  uploadStatus.textContent = t('pick.hint.loading');

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      uploadLabel.textContent = t('pick.change');
      outlineTool.setImage(img);
      preview.classList.add('has-image');
      uploadStatus.className = 'pick-status ok';
      uploadStatus.textContent = t('pick.hint.loaded', { name: file.name });
      pendingCanvas = null;
      startBtn.disabled = true;
    };
    img.onerror = () => {
      uploadStatus.className = 'pick-status err';
      uploadStatus.textContent = t('pick.hint.failed');
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

/* ---------- wiring ---------- */
fileInput.addEventListener('change', (e) => {
  handleFile(e.target.files && e.target.files[0]);
});

undoBtn.addEventListener('click', () => outlineTool.undo());
clearBtn.addEventListener('click', () => outlineTool.clear());

startBtn.addEventListener('click', () => {
  if (!pendingCanvas) return;
  window.applyChosenArtwork(pendingCanvas);
  closePicker();
});

skipBtn.addEventListener('click', () => {
  // Skipping restores the stock mochi when a custom picture is in use.
  window.applyChosenArtwork(null);
  closePicker();
});

function closePicker() {
  overlay.classList.add('gone');
  overlay.style.display = 'none';
  document.body.classList.remove('picking');
}

/* Reopen the picker, e.g. from the "挂载照片" button. */
function openPicker() {
  overlay.style.display = '';
  overlay.classList.remove('gone');
  document.body.classList.add('picking');
  pendingCanvas = null;
  pendingImage = null;
  startBtn.disabled = true;
  uploadStatus.className = 'pick-status';
  uploadStatus.textContent = t('pick.hint.choose');
  outlineTool.clear();
}

window.openPicturePicker = openPicker;

// Apply the saved language before the first paint of the picker.
initLang();
openPicker();

// Refine the language from the visitor's country, unless they picked one.
initLangByIp().then(() => {
  uploadStatus.textContent = t('pick.hint.choose');
});
