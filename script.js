// مواعيد التسجيل بتوقيت القاهرة (بتتكرر كل جمعة)
const OPEN_DAY = "Fri";
const OPEN_HOUR = 13; // من 1 الظهر
const END_HOUR = 24;  // لحد 12 بالليل

const form = document.getElementById("regForm");
const msg = document.getElementById("msg");

const cairo = new Intl.DateTimeFormat("en-US", {
  timeZone: "Africa/Cairo",
  weekday: "short",
  hour: "numeric",
  hourCycle: "h23",
});

function checkTime() {
  const parts = cairo.formatToParts(new Date());
  const day = parts.find((p) => p.type === "weekday").value;
  const hour = Number(parts.find((p) => p.type === "hour").value);
  const open = day === OPEN_DAY && hour >= OPEN_HOUR && hour < END_HOUR;

  form.hidden = !open;
msg.textContent = open
    ? "التسجيل مفتوح لحد الساعة 12 بالليل"
    : "التسجيل مقفول دلوقتي، بيفتح يوم الجمعة الساعة 1 الظهر.";
}

checkTime();
setInterval(checkTime, 1000);
