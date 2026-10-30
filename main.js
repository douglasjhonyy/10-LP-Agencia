/* ===== PASSO 9: JavaScript do horizontal scroll ===== */
const section = document.querySelector('.hscroll');
const track   = document.querySelector('.track');
const bar     = document.getElementById('bar');
 
// 9a) Define a altura da seção: quanto maior o "caminho" lateral, mais rolagem vertical é necessária
function setHeight(){
  const distance = track.scrollWidth - window.innerWidth;       // quanto falta andar para o lado
  section.style.height = (distance + window.innerHeight) + 'px';
}
 
// 9b) Converte a rolagem vertical em movimento horizontal
function update(){
  const top   = section.getBoundingClientRect().top;             // posição da seção em relação à tela
  const total = section.offsetHeight - window.innerHeight;       // rolagem total disponível
  const p = Math.min(Math.max(-top / total, 0), 1);              // progresso de 0 a 1
  const distance = track.scrollWidth - window.innerWidth;
  track.style.transform = `translateX(${-p * distance}px)`;      // move a trilha para a esquerda
  bar.style.width = (p * 100) + '%';                             // barra de progresso
}
 
setHeight(); update();
window.addEventListener('scroll', update, {passive:true});
window.addEventListener('resize', () => { setHeight(); update(); });
 
/* ===== PASSO 12 (antes 10): animação de entrada com IntersectionObserver ===== */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
}, {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
 
 
/* ===== PASSO 11: formulário (demo: sem servidor) ===== */
document.getElementById('form').addEventListener('submit', ev => {
  ev.preventDefault();                                           // impede recarregar a página
  document.getElementById('ok').textContent = 'Recebemos seu pedido! Entraremos em contato em até 24h.';
  ev.target.reset();
});