// Countdown Timer
const countdownEl = document.getElementById('countdown');
const eventDate = new Date('2025-09-25T06:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = eventDate - now;

  if (diff <= 0) {
    countdownEl.innerHTML = "Acara telah dimulai!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  countdownEl.innerHTML = `Tersisa ${days}h ${hours}j ${minutes}m ${seconds}d`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Form Submission
document.getElementById('formDaftar').addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('nama').value;
  const email = document.getElementById('email').value;

  document.getElementById('pesanSukses').style.display = 'block';
  document.getElementById('pesanSukses').innerText = `Terima kasih, ${nama}! Pendaftaran Anda telah diterima.`;

  document.getElementById('formDaftar').reset();
});
