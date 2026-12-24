// 日による負荷の差を1問以内に収め、端数は前半の日に配分する。
function dailyPlan(total, days) {
  const base = Math.floor(total / days);
  const extra = total % days;
  const high = base + (extra > 0 ? 1 : 0);
  return {
    high,
    detail: extra === 0
      ? days + '日間、毎日同じペースで一周できます。'
      : '最初の' + extra + '日は' + high + '問ずつ、残りの' + (days - extra) + '日は' + base + '問ずつ。'
  };
}

const planner = document.querySelector('#study-plan');
if (planner) {
  const range = planner.querySelector('input[type="range"]');
  const scope = planner.querySelector('select');
  const appLink = planner.querySelector('.fp-link');
  const mainPage = appLink.href;
  const mainLabel = appLink.textContent;
  const update = () => {
    const days = Number(range.value);
    const result = dailyPlan(Number(scope.value), days);
    range.setAttribute('aria-valuetext', days + '日');
    planner.querySelector('.plan-days').textContent = days + '日';
    planner.querySelector('.plan-number').textContent = result.high.toLocaleString('ja-JP');
    planner.querySelector('.plan-detail').textContent = result.detail;
    const {note, page, label} = scope.selectedOptions[0].dataset;
    planner.querySelector('.plan-note').textContent = note;
    appLink.href = page ? mainPage + '?ppid=' + page : mainPage;
    appLink.textContent = label ? label + 'をApp Storeで見る' : mainLabel;
  };
  range.addEventListener('input', update);
  scope.addEventListener('change', update);
  update();
  planner.querySelector('.plan-controls').hidden = false;
}
