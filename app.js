const p1Button = document.querySelector('#p1-button');
const p2Button = document.querySelector('#p2-button');
const resetButton = document.querySelector('#reset');
const playTo = document.querySelector('#playto');

const p1Display = document.querySelector('#p1-display');
const p2Display = document.querySelector('#p2-display');

let p1Score = 0; // Player 1 Score
let p2Score = 0; // Player 2 Score
let winningScore = 0; // Score menang
let isGameOver = false; // Apakah permainan sudah selesai

function disableButton() {
	if (winningScore == 0) { // Jika belum ada score menang
		p1Button.setAttribute('disabled', ''); // Nonaktifkan tombol Player 1
		p2Button.setAttribute('disabled', ''); // Nonaktifkan tombol Player 2
	} else {
		p1Button.removeAttribute('disabled'); // Aktifkan tombol Player 1
		p2Button.removeAttribute('disabled'); // Aktifkan tombol Player 2
	}
}

function reset() { // Reset permainan
	isGameOver = false; // Apakah permainan sudah selesai
	p1Score = 0; // Skor Player 1
	p2Score = 0; // Skor Player 2
	p1Display.textContent = 0; // Tampilkan skor Player 1
	p2Display.textContent = 0; // Tampilkan skor Player 2
	p1Display.classList.remove('text-success'); // Hapus kelas sukses dari Player 1
	p2Display.classList.remove('text-success'); // Hapus kelas sukses dari Player 2
}

p1Button.addEventListener('click', function () {
	if (!isGameOver) { // Jika permainan belum selesai
		p1Score++; // Tambah skor Player 1
		if (p1Score === winningScore) { // Jika skor Player 1 mencapai skor menang
			isGameOver = true; // Tandai permainan sebagai selesai
			p1Display.classList.add('text-success'); // Tambahkan kelas sukses ke Player 1
		}
		p1Display.textContent = p1Score; // Tampilkan skor Player 1
	}
});

p2Button.addEventListener('click', function () {
	if (!isGameOver) { // Jika permainan belum selesai
		p2Score++; // Tambah skor Player 2
		if (p2Score === winningScore) { // Jika skor Player 2 mencapai skor menang
			isGameOver = true; // Tandai permainan sebagai selesai
			p2Display.classList.add('text-success'); // Tambahkan kelas sukses ke Player 2
		}
		p2Display.textContent = p2Score; // Tampilkan skor Player 2
	}
});

resetButton.addEventListener('click', reset); // Reset permainan

playTo.addEventListener('change', function () { // Ketika nilai input berubah
	winningScore = parseInt(this.value); // Set skor menang
	disableButton(); // Nonaktifkan tombol jika perlu
	reset(); // Reset permainan
});

disableButton();
