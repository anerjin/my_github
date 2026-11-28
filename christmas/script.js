// 눈 내리는 효과
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
let flakes = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  flakes = Array.from({ length: Math.floor(innerWidth / 8) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    v: Math.random() * 1 + 0.5,
  }));
}

function snow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  for (const f of flakes) {
    f.y += f.v;
    f.x += Math.sin(f.y / 30) * 0.5;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(snow);
}
addEventListener('resize', resize);
resize();
snow();

// 카운트다운: 12월 25일이 지나면 다음 해 크리스마스
function nextChristmas(now) {
  const target = new Date(now.getFullYear(), 11, 25);
  if (now >= new Date(now.getFullYear(), 11, 26)) target.setFullYear(now.getFullYear() + 1);
  return target;
}
console.assert(nextChristmas(new Date(2026, 10, 28)).getTime() === new Date(2026, 11, 25).getTime());
console.assert(nextChristmas(new Date(2026, 11, 26)).getFullYear() === 2027);

const msg = document.getElementById('today-msg');
function tick() {
  const now = new Date();
  const diff = Math.max(0, nextChristmas(now) - now);
  msg.hidden = !(now.getMonth() === 11 && now.getDate() === 25);
  const s = Math.floor(diff / 1000);
  document.getElementById('d').textContent = Math.floor(s / 86400);
  document.getElementById('h').textContent = Math.floor(s / 3600) % 24;
  document.getElementById('m').textContent = Math.floor(s / 60) % 60;
  document.getElementById('s').textContent = s % 60;
}
tick();
setInterval(tick, 1000);

// 소원 트리 (브라우저에 저장)
const list = document.getElementById('wish-list');
const input = document.getElementById('wish-input');
const wishes = JSON.parse(localStorage.getItem('wishes') || '[]');

function addWish(text) {
  const li = document.createElement('li');
  li.textContent = '⭐ ' + text; // textContent라 HTML 주입 안전
  list.append(li);
}
wishes.forEach(addWish);

document.getElementById('wish-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  wishes.push(text);
  localStorage.setItem('wishes', JSON.stringify(wishes));
  addWish(text);
  input.value = '';
});
