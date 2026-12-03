// 与现有 active/hidden 状态同步，避免剧场背后的控件抢走键盘焦点。
export function bindScreenAccess(doc = document) {
  const cover = doc.getElementById('cover');
  const play = doc.getElementById('play');
  const dialogs = [...doc.querySelectorAll('[role="dialog"]')];
  let current = null;
  let returnFocus = null;
  const controls = (root) => [...root.querySelectorAll('button, input, select, textarea, [tabindex="0"], a[href]')]
    .filter((el) => !el.disabled && !el.closest('.hidden') && !el.closest('[inert]'));
  const sync = () => {
    const dialog = dialogs.slice().reverse().find((el) => !el.classList.contains('hidden')) || null;
    const playing = play.classList.contains('active');
    cover.inert = playing || !!dialog;
    play.inert = !playing || !!dialog;
    cover.setAttribute('aria-hidden', String(cover.inert));
    play.setAttribute('aria-hidden', String(play.inert));
    dialogs.forEach((el) => {
      el.inert = el !== dialog;
      el.setAttribute('aria-hidden', String(el !== dialog));
    });
    if (dialog !== current) {
      if (dialog) {
        if (!current) returnFocus = doc.activeElement;
        (controls(dialog)[0] || dialog).focus();
      } else {
        const target = returnFocus && !returnFocus.closest('[inert], .hidden') ? returnFocus : controls(playing ? play : cover)[0];
        target?.focus();
        returnFocus = null;
      }
      current = dialog;
    } else if (!dialog && doc.activeElement?.closest('[inert]')) {
      controls(playing ? play : cover)[0]?.focus();
    }
  };
  const observer = new doc.defaultView.MutationObserver(sync);
  [cover, play, ...dialogs].forEach((el) => observer.observe(el, { attributes: true, attributeFilter: ['class'] }));
  doc.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !current) return;
    const items = controls(current);
    const first = items[0];
    const last = items[items.length - 1];
    if (!first) { event.preventDefault(); return; }
    if (!items.includes(doc.activeElement) || (event.shiftKey ? doc.activeElement === first : doc.activeElement === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
  sync();
  return () => observer.disconnect();
}
