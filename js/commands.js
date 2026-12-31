// Search on the voice command library page. Without it the page is a plain list.
(() => {
  const form = document.querySelector('.cmd-search');
  const query = document.getElementById('cmd-q');
  const os = document.getElementById('cmd-os');
  const count = document.getElementById('cmd-count');
  const none = document.querySelector('.cmd-none');
  const jump = document.querySelector('.cmd-jump');
  const groups = [...document.querySelectorAll('.cmd-group')].map((el) => ({
    el,
    cards: [...el.querySelectorAll('.cmd')].map((card) => ({
      el: card,
      os: card.dataset.os.split(' '),
      text: `${card.textContent} ${card.dataset.words} ${el.querySelector('h2').textContent}`.toLowerCase(),
    })),
  }));

  function update() {
    const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const group of groups) {
      let here = 0;
      for (const card of group.cards) {
        const match = (!os.value || card.os.includes(os.value)) && words.every((w) => card.text.includes(w));
        card.el.hidden = !match;
        if (match) here++;
      }
      group.el.hidden = here === 0;
      shown += here;
    }
    count.textContent = shown === 1 ? '1 command' : `${shown} commands`;
    none.hidden = shown > 0;
    jump.hidden = words.length > 0;
  }

  form.hidden = false;
  form.addEventListener('submit', (e) => e.preventDefault());
  query.addEventListener('input', update);
  os.addEventListener('change', update);
  update();
})();
