const wrap = document.getElementById('wrap');
const mode_change = document.querySelector('.mode_change');
const modeBtn = document.querySelector('.modeBtn');

modeBtn.addEventListener('click', () => {
    mode_change.classList.toggle('active');
    modeBtn.classList.toggle('active');
    wrap.classList.toggle('dark');
});