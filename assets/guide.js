(function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.check-item input'));
  var key = 'guide-checklist:' + location.pathname;
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) {}
  function render() {
    var count = boxes.filter(function (box) { box.closest('.check-item').classList.toggle('is-done', box.checked); return box.checked; }).length;
    document.getElementById('progress-count').textContent = count;
    document.getElementById('progress-total').textContent = boxes.length;
    document.getElementById('progress-fill').style.width = (boxes.length ? count / boxes.length * 100 : 0) + '%';
  }
  boxes.forEach(function (box) {
    var id = box.getAttribute('data-key');
    box.checked = !!saved[id];
    box.addEventListener('change', function () { saved[id] = box.checked; try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {} render(); });
  });
  render();
  var form = document.getElementById('age-form');
  if (form) form.addEventListener('submit', function (event) {
    event.preventDefault();
    var dob = document.getElementById('dob').value;
    var result = document.getElementById('age-result');
    if (!dob) { result.textContent = 'Enter your date of birth.'; return; }
    if (form.dataset.rule === 'arde') {
      result.textContent = dob <= '2009-01-01' ? 'You meet the minimum age of 18 on 1 January 2027. Check the other conditions in the notice.' : 'You are under 18 on 1 January 2027. Check the notice for applicable rules.';
    } else {
      result.textContent = dob > '1997-12-01' ? 'You meet the standard upper age limit on 1 December 2026. Check the other conditions in the notice.' : 'You are above the standard upper age limit. You may qualify for a relaxation; check the notice.';
    }
  });
})();
