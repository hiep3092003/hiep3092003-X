const STORAGE_KEY = "daily-photo-record";

const statusEl = document.getElementById("status");
const videoEl = document.getElementById("video");
const canvasEl = document.getElementById("canvas");
const captureBtn = document.getElementById("captureBtn");
const resetBtn = document.getElementById("resetBtn");
const resultSection = document.getElementById("resultSection");
const photoEl = document.getElementById("photo");
const downloadLink = document.getElementById("downloadLink");

let cameraStream;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getStoredRecord() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

function setStoredRecord(record) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
}

function updateUi() {
  const record = getStoredRecord();

  if (record?.date === todayKey()) {
    statusEl.textContent = "Bạn đã chụp ảnh hôm nay rồi ✅";
    captureBtn.disabled = true;
    showResult(record.imageDataUrl);
    return;
  }

  statusEl.textContent = "Bạn chưa chụp ảnh hôm nay. Hãy chụp 1 tấm nhé!";
  captureBtn.disabled = false;
  resultSection.hidden = true;
}

function showResult(imageDataUrl) {
  resultSection.hidden = false;
  photoEl.src = imageDataUrl;
  downloadLink.href = imageDataUrl;
}

async function initCamera() {
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false,
    });
    videoEl.srcObject = cameraStream;
  } catch (error) {
    statusEl.textContent = "Không thể mở camera. Hãy cấp quyền camera và tải lại trang.";
    captureBtn.disabled = true;
  }
}

function capturePhoto() {
  const context = canvasEl.getContext("2d");
  context.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);
  const imageDataUrl = canvasEl.toDataURL("image/jpeg", 0.92);
  const record = { date: todayKey(), imageDataUrl };
  setStoredRecord(record);
  updateUi();
}

captureBtn.addEventListener("click", capturePhoto);
resetBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  updateUi();
});

updateUi();
initCamera();
