// Enhance the examples only when JavaScript is available. Without it all four
// examples remain readable, with headings and no inactive controls.
document.querySelectorAll('[data-tabs]').forEach(function (root) {
  const tabs = Array.from(root.querySelectorAll('[data-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-panel]'));

  function select(tab, moveFocus) {
    tabs.forEach(function (item) {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== tab.dataset.tab;
    });
    if (moveFocus) tab.focus();
  }

  panels.forEach(function (panel) {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', 'tab-' + panel.dataset.panel);
    panel.tabIndex = 0;
  });
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (event) {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(tabs[next], true);
    });
  });
  select(tabs[0], false);
  root.classList.add('is-enhanced');
  root.querySelector('[role="tablist"]').hidden = false;
});
