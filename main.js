const publications = document.querySelector('#publications');
const filters = publications.querySelector('.filters');
const byDate = [...publications.querySelectorAll('article')];
const byRank = [...byDate].sort((a, b) =>
  (a.dataset.rank ?? Infinity) - (b.dataset.rank ?? Infinity)
);

function showPapers(choice) {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.dataset.filter === choice);
  }
  const selected = choice === 'selected';
  for (const paper of selected ? byRank : byDate) {
    paper.hidden = selected ? !paper.dataset.rank : choice !== 'all' && paper.dataset.type !== choice;
    publications.append(paper);
  }
}

filters.hidden = false;
showPapers('selected');
filters.addEventListener('click', event => {
  const choice = event.target.dataset.filter;
  if (choice) showPapers(choice);
});

const preview = document.querySelector('dialog');
const image = preview.querySelector('img');
if (preview.showModal) {
  document.querySelectorAll('figure a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.querySelector('img').src;
      image.alt = link.querySelector('img').alt;
      preview.querySelector('p').textContent = image.alt;
      preview.querySelector('a').href = link.href;
      preview.showModal();
    });
  });
  preview.addEventListener('click', event => {
    if (event.target === preview) preview.close();
  });
}

const navLinks = [...document.querySelectorAll('nav a')];
function updateNavigation() {
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const active = bottom ? navLinks.at(-1) : navLinks.filter(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= 100
  ).pop();
  navLinks.forEach(link => {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);
updateNavigation();
