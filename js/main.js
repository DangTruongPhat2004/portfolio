// ===== Pomodoro timer =====
// Kiến trúc: state → render. Mọi thứ hiện trên màn hình đều suy ra từ state.

const DURATION = 25 * 60; // số giây của 1 phiên. Khi test có thể tạm đổi thành 5

// --- DOM (giảng viên viết sẵn) ---
const timerEl = document.querySelector("#timer");
const startBtn = document.querySelector("#start-btn");
const pauseBtn = document.querySelector("#pause-btn");
const resetBtn = document.querySelector("#reset-btn");

// --- State (theo kế hoạch A3) ---
let secondsLeft = DURATION;
let intervalId = null; // null = đang không chạy
let endTime = null; // mốc thời gian (ms) lúc hết giờ, để tính lại cho khỏi bị trễ

// Đổi số giây → chuỗi "mm:ss". Ví dụ formatTime(65) → "01:05"
function formatTime(totalSeconds) {
  // TODO 1: tính phút và giây, thêm số 0 bên trái cho đủ 2 chữ số, trả về "mm:ss"
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");
  return `${formattedMinutes}:${formattedSeconds}`;
}

function render() {
  timerEl.textContent = formatTime(secondsLeft);
}

function tick() {
    console.log((endTime - Date.now()) / 1000);
  // TODO 2: tính lại secondsLeft từ endTime (công thức bạn tự viết ở A4c)
  const now = Date.now();
  secondsLeft = Math.ceil((endTime - now) / 1000);
  // TODO 3: nếu secondsLeft <= 0 → gán secondsLeft = 0 và dừng đồng hồ (theo quyết định ở A3)
  if (secondsLeft <= 0) {
    secondsLeft = 0;
    pause();
  }
  render();
}

function start() {
  // TODO 4: guard — nếu đang chạy thì không làm gì
  if (intervalId !== null) {
    return;
  }
  // TODO 5: tính endTime từ thời điểm hiện tại + số giây còn lại
  endTime = Date.now() + secondsLeft * 1000;
  // TODO 6: gọi setInterval chạy tick mỗi 1000ms, nhớ lưu id lại
  intervalId = setInterval(tick, 1000);
}

function pause() {
  // TODO 7: dừng interval và đưa intervalId về trạng thái "không chạy"
  clearInterval(intervalId);
  intervalId = null;
}

function reset() {
  // TODO 8: dừng, đưa secondsLeft về DURATION, rồi vẽ lại
  pause();
  secondsLeft = DURATION;
  render();
}

// --- Events (giảng viên viết sẵn) ---
startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);

render(); // vẽ lần đầu
