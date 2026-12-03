// 连续移动保留按键状态；法术只响应一次真实按下，失焦后不保留移动。
export function bindKeyboardControls(app, win = window, doc = document) {
  const clearKeys = () => { app.keys = {}; app.strikeBufferTimer = 0; };
  win.addEventListener('blur', clearKeys);
  doc.addEventListener('visibilitychange', () => {
    if (doc.hidden) clearKeys();
  });
  win.addEventListener('keyup', (event) => {
    app.keys[event.key.toLowerCase()] = false;
  });
  win.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
    if (event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if ((event.key === ' ' || event.key === 'Enter') && event.target?.closest?.('button')) return;
    if (app.screen !== 'play' || app.stage.active || app.hasOpenModal()) return;
    const key = event.key.toLowerCase();
    app.keys[key] = true;
    if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) event.preventDefault();
    if (event.repeat) return;
    if (key === ' ' || key === 'arrowup' || key === 'w') app.triggerJump();
    else if (key === 'q') app.toggleCloud();
    else if (key === 'j') app.triggerStrike();
    else if (key === 'r') app.triggerFlip();
    else if (key === 'f') app.triggerFireEye();
    else if (key === 'e') {
      const near = app.getNearestRealm();
      if (near) app.enterStageWithZoom(near);
    }
  });
}
