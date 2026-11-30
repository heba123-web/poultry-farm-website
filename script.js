// عدّلي التواريخ هنا بصيغة: سنة-شهر-يوم (مثال: 2026-12-01)
const cycleDates = {
  start: "2026-12-01", // تاريخ بداية الدورة
  end: "2027-01-20",   // تاريخ انتهاء الدورة
  sale: "2027-01-15"   // تاريخ بداية البيع
}; 

// تحويل التاريخ إلى شكل عربي واضح
function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  if (Number.isNaN(date.getTime())) return "سيتم تحديده";
  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric", month: "long", year: "numeric"
  }).format(date);
}

document.getElementById("startDate").textContent = formatDate(cycleDates.start);
document.getElementById("endDate").textContent = formatDate(cycleDates.end);
document.getElementById("saleDate").textContent = formatDate(cycleDates.sale);

// إظهار الوقت المتبقي حتى بداية البيع
const saleDate = new Date(cycleDates.sale + "T00:00:00");
const today = new Date();
today.setHours(0, 0, 0, 0);
const daysLeft = Math.ceil((saleDate - today) / (1000 * 60 * 60 * 24));
const countdown = document.getElementById("countdown");

if (Number.isNaN(saleDate.getTime())) {
  countdown.textContent = "تابعونا لمعرفة موعد بداية البيع";
} else if (daysLeft > 0) {
  countdown.textContent = `متبقي ${daysLeft} يوم على بداية البيع`;
} else if (daysLeft === 0) {
  countdown.textContent = "بداية البيع اليوم! تواصلوا معنا للطلب";
} else {
  countdown.textContent = "بدأ البيع — تواصلوا معنا لمعرفة المتاح";
}

// قائمة الموبايل
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();
