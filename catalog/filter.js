(() => {
  const input = document.querySelector('input[type=search]');
  const buttons = [...document.querySelectorAll('.filters button')];
  const groups = [...document.querySelectorAll('main section')];
  const empty = document.getElementById('empty');
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const items = groups.map(group => [...group.querySelectorAll('a')].map(link => ({
    link, text: normalize(link.textContent + link.dataset.keywords)
  })));
  let choice = 0;
  function filter() {
    const words = input.value.trim().split(/\s+/).map(normalize);
    let hits = 0;
    groups.forEach((group, index) => {
      let visible = 0;
      for (const {link, text} of items[index]) {
        link.hidden = (choice !== 0 && index + 1 !== choice) || !words.every(w => text.includes(w));
        if (!link.hidden) visible++;
      }
      hits += visible;
      group.hidden = !visible;
    });
    empty.hidden = hits > 0;
    document.querySelector('output').textContent = hits + '件';
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(choice === i)));
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => { choice = i; filter(); }));
  empty.querySelector('button').addEventListener('click', () => {
    input.value = '';
    choice = 0;
    filter();
    input.focus();
  });
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
  for (const el of document.querySelectorAll('.search, .filters, output')) el.hidden = false;
  filter();
})();
