const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const hintText = document.getElementById("hintText");

const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalBtn = document.getElementById("closeModalBtn");
const letterText = document.getElementById("letterText");

let opening = false;
let letterOpened = false;

const MESSAGE = `
วาเลนไทน์ปีแรกขอโทษนะที่ไม่ได้ไปอยู่ด้วยตรงนั้นและไม่ได้มีของขวัญชิ้นใหญ่ให้ แต่เรามีข้อความเล็กๆน้อยๆมาฝากนะ Happy Valentine’s na 🤍ขอบคุณที่เข้ามาทำให้ทุกวันไม่ได้เป็นแค่วันธรรมดานะ ขอบคุณที่เข้ามาเป็นรอยยิ้ม เป็นความสบายใจที่ทำให้เรามีความสุขในทุกวัน ขอบคุณที่ค่อยให้กำลังใจเรามาตลอดตั้งแต่วันแรก วาเลนไทน์ปีหน้าสัญญาว่ายังจะอยู่เป็นคนพิเศษแบบนี้ต่อไปนะ
`;

// 📨 คลิกที่ซองจดหมาย
openLetter.addEventListener("click", () => {

  // ถ้าเปิดแล้ว → คลิกเพื่ออ่านจดหมาย
  if (letterOpened) {
    openModal();
    return;
  }

  if (opening) return;
  opening = true;

  // ซ่อนคำแนะนำ
  hintText.style.display = "none";

  // ปรับปุ่ม
  readBtn.textContent = "กำลังเปิดจดหมาย...";

  // letter2
  openLetter.classList.remove("letter-closed");
  openLetter.src = "assets/letter2.png";

  // ไป letter3
  setTimeout(() => {
    openLetter.src = "assets/letter3.png";
    letterOpened = true;
    opening = false;

    readBtn.textContent = "อ่านจดหมาย";
  }, 600);
});

// ปุ่มอ่านจดหมาย
readBtn.addEventListener("click", () => {
  if (!letterOpened) return;
  openModal();
});

// เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ปิด modal
closeModalBtn.addEventListener("click", () => {
  modalBackdrop.style.display = "none";
});

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    modalBackdrop.style.display = "none";
  }
});
