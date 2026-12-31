const replies = document.querySelectorAll('.answers button');
const analysis = document.querySelector('.analysis');
const explanations = [
  ['Quem está se adaptando?', 'Você já se ofereceu para mudar a sua agenda antes de saber se ela está livre. Se isso se repete, vale esperar uma sugestão dela antes de mexer nos seus planos.'],
  [analysis.querySelector('h3').textContent, analysis.querySelector('p').textContent]
];
replies.forEach((button, index) => {
  button.addEventListener('click', () => {
    replies.forEach(reply => reply.setAttribute('aria-pressed', String(reply === button)));
    const [title, text] = explanations[index];
    analysis.querySelector('h3').textContent = title;
    analysis.querySelector('p').textContent = text;
  });
});

const choices = [...document.querySelectorAll('.checks input')];
const prompts = [
  'Observe quem retoma o contato depois que uma conversa termina. Olhe para a última semana inteira, sem tirar conclusões por uma mensagem isolada.',
  'Combine até que horas faz sentido esperar a confirmação. Depois disso, faça seus próprios planos.',
  'Proponha uma data com antecedência. Observe se ela também abre espaço para você na agenda.',
  'Antes do próximo encontro, escolha algo que caiba no seu orçamento e converse sobre como dividir a conta.',
  'Comece pelo que aconteceu e pelo que você precisa. Por exemplo, “Quando você desmarca em cima da hora, eu perco a noite. Pode me avisar antes?”',
  'Diga o que você procura e pergunte o que ela quer. Uma resposta diferente da sua também ajuda a decidir o próximo passo.'
];
const reflection = document.querySelector('#reflection');
const initial = reflection.textContent;
function updateChecklist(event) {
  const selected = choices.filter(choice => choice.checked);
  const current = event?.target.checked ? event.target : selected[0];
  document.querySelector('output').textContent = selected.length + ' de ' + choices.length + ' situações marcadas';
  reflection.textContent = current ? prompts[choices.indexOf(current)] : initial;
}
choices.forEach(choice => choice.addEventListener('change', updateChecklist));
updateChecklist();

const sticky = document.querySelector('.sticky');
const header = document.querySelector('header');
const offer = document.querySelector('.closing');
const purchaseLinks = [...document.querySelectorAll('main .btn')];
function updateBar() {
  const visibleButton = purchaseLinks.some(link => {
    const rect = link.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  });
  sticky.classList.toggle('show', header.getBoundingClientRect().bottom < 0 &&
    offer.getBoundingClientRect().top > window.innerHeight && !visibleButton);
}
window.addEventListener('scroll', updateBar, {passive:true});
window.addEventListener('resize', updateBar);
updateBar();
