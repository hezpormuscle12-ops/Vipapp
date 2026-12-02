const crosshair = document.getElementById('crosshair');
const fab = document.getElementById('fab');
const panel = document.getElementById('panel');
const closeBtn = document.getElementById('close');
const sizeEl = document.getElementById('size');
const opacityEl = document.getElementById('opacity');
const colorEl = document.getElementById('color');

// Vị trí tâm
let x = window.innerWidth / 2;
let y = window.innerHeight / 2;
let visible = true;

function updatePosition() {
  crosshair.style.left = x + 'px';
  crosshair.style.top = y + 'px';
}

updatePosition();

/* ==== DI CHUYỂN BẰNG CHUỘT ==== */
// Chuột di chuyển → tâm đi theo (dành cho mobilelador)
document.addEventListener('mousemove', (e) => {
  if (!visible) return;
  x = e.clientX;
  y = e.clientY;
  updatePosition();
});

// Hỗ trợ chạm (nếu dùng tay)
document.addEventListener('touchmove', (e) => {
  if (!visible) return;
  const t = e.touches[0];
  x = t.clientX;
  y = t.clientY;
  updatePosition();
}, { passive: true });

/* ==== PHÍM TẮT ==== */
document.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h') {
    visible = !visible;
    crosshair.style.display = visible ? 'block' : 'none';
  }
  if (k === 'r') {
    x = window.innerWidth / 2;
    y = window.innerHeight / 2;
    updatePosition();
  }
});

/* ==== PANEL ==== */
fab.addEventListener('click', () => panel.classList.toggle('show'));
closeBtn.addEventListener('click', () => panel.classList.remove('show'));

sizeEl.addEventListener('input', () => {
  crosshair.style.width = sizeEl.value + 'px';
  crosshair.style.height = sizeEl.value + 'px';
});

opacityEl.addEventListener('input', () => {
  crosshair.style.opacity = opacityEl.value / 100;
});

colorEl.addEventListener('input', () => {
  crosshair.style.color = colorEl.value;
});

// Khởi tạo
crosshair.style.color = colorEl.value;
crosshair.style.width = sizeEl.value + 'px';
crosshair.style.height = sizeEl.value + 'px';