const cards = document.querySelectorAll('.card-vessel');

const items = [];

cards.forEach(card => {
  const move = card.querySelector('.card-creature-wrap');

  const item = {
    card,
    move,
    mouseX: 0,
    mouseY: 0,
    currentX: 0,
    currentY: 0
  };

  items.push(item);

  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    item.mouseX = x * 15;
    item.mouseY = y * 15;
  });

  card.addEventListener('mouseleave', () => {
    item.mouseX = 0;
    item.mouseY = 0;
  });
});

function animate() {
  items.forEach(item => {
    item.currentX += (item.mouseX - item.currentX) * 0.1;
    item.currentY += (item.mouseY - item.currentY) * 0.1;

    item.move.style.transform =
      `translate(${item.currentX}px, ${item.currentY}px)`;
  });

  requestAnimationFrame(animate);
}

animate();