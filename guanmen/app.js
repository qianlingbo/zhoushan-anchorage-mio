const YEAR = 2026;
const beijingISO = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Shanghai', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts().map(part => [part.type,part.value]));
  return [p.year,p.month,p.day].join('-');
};
const pad = n => String(n).padStart(2, '0');
const dateFromISO = iso => { const [y,m,d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const isoFromDate = date => `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
const dayOfYear = date => (Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()) - Date.UTC(date.getFullYear(),0,0)) / 86400000;
const fmtTime = mins => `${pad(Math.floor(mins / 60) % 24)}:${pad(Math.round(mins % 60))}`;
const fmtDuration = mins => `${pad(Math.floor(mins/60))}h ${pad(mins%60)}m`;
const weekNames = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
const weekShort = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

// NOAA solar position approximation: nautical twilight is solar center at -12°.
function solarEvent(date, zenith, sunrise) {
  const n = dayOfYear(date), lngHour = 121.55 / 15;
  const t = n + ((sunrise ? 6 : 18) - lngHour) / 24;
  const M = (0.9856 * t) - 3.289;
  let L = M + 1.916 * Math.sin(M*Math.PI/180) + 0.020 * Math.sin(2*M*Math.PI/180) + 282.634;
  L = (L + 360) % 360;
  let RA = Math.atan(0.91764 * Math.tan(L*Math.PI/180)) * 180/Math.PI;
  RA = (RA + 360) % 360; RA = RA + (Math.floor(L/90)*90 - Math.floor(RA/90)*90);
  RA /= 15;
  const sinDec = 0.39782 * Math.sin(L*Math.PI/180), cosDec = Math.cos(Math.asin(sinDec));
  const cosH = (Math.cos(zenith*Math.PI/180) - sinDec*Math.sin(29.87*Math.PI/180)) / (cosDec*Math.cos(29.87*Math.PI/180));
  const H = sunrise ? 360 - Math.acos(Math.max(-1,Math.min(1,cosH)))*180/Math.PI : Math.acos(Math.max(-1,Math.min(1,cosH)))*180/Math.PI;
  const UT = (H/15 + RA - 0.06571*t - 6.622 - lngHour + 24) % 24;
  return Math.round((((UT + 8) % 24) + 24) % 24 * 60);
}
function solarTimes(date) {
  const dawn = solarEvent(date, 102, true), dusk = solarEvent(date, 102, false);
  const sunrise = solarEvent(date, 90.833, true), sunset = solarEvent(date, 90.833, false);
  return { dawn, dusk, sunrise, sunset };
}

function makeDay(date) {
  const iso = isoFromDate(date);
  const sun = solarTimes(date);
  const sourceWindows = window.C1_WINDOWS_2026?.[iso] || [];
  const rawWindows = sourceWindows.map(([start, end]) => ({ start, end, duration: end - start }));
  const windows = rawWindows.map(w => ({ ...w, start: Math.max(w.start, sun.dawn), end: Math.min(w.end, sun.dusk) })).filter(w => w.end > w.start).map(w => ({ ...w, duration: w.end - w.start }));
  const blockedWindows = rawWindows.flatMap(w => {
    const blocked = [];
    if (w.start < sun.dawn) blocked.push({ ...w, end: Math.min(w.end, sun.dawn), duration: Math.min(w.end, sun.dawn) - w.start });
    if (w.end > sun.dusk) blocked.push({ ...w, start: Math.max(w.start, sun.dusk), duration: w.end - Math.max(w.start, sun.dusk) });
    return blocked.filter(part => part.duration > 0);
  });
  return { iso, date, windows, rawWindows, blockedWindows, sun };
}
let selected = beijingISO();

const els = {
  picker: document.querySelector('#date-picker'), readable: document.querySelector('#date-readable'), timelineDate: document.querySelector('#timeline-date'),
  sunrise: document.querySelector('#sunrise-time'), sunriseReal: document.querySelector('#sunrise-real'), sunsetReal: document.querySelector('#sunset-real'), sunset: document.querySelector('#sunset-time'),
  safeLayer: document.querySelector('#safe-layer'), blockedLayer: document.querySelector('#blocked-layer'), twilightLayer: document.querySelector('#twilight-layer'), labels: document.querySelector('#timeline-labels'), ticks: document.querySelector('#axis-ticks'), markers: document.querySelector('#sun-markers'), callouts: document.querySelector('#time-callouts'), list: document.querySelector('#window-list'), ship: document.querySelector('#ship-marker')
};
const pct = mins => `${Math.max(0,Math.min(100, mins / 1440 * 100))}%`;

function renderTimeline(day) {
  const sun = day.sun;
  els.labels.innerHTML = [0,6,12,18,24].map(h => `<span style="left:${h/24*100}%">${pad(h)}:00</span>`).join('');
  els.ticks.innerHTML = Array.from({length:25}, (_,h) => `<span style="left:${h/24*100}%">${pad(h)}</span>`).join('');
  els.twilightLayer.innerHTML = `<div class="night-segment" style="left:0;width:${pct(sun.dawn)}"><span>夜间禁行</span></div><div class="twilight-segment" style="left:${pct(sun.dawn)};width:${pct(sun.sunrise-sun.dawn)}"></div><div class="day-segment" style="left:${pct(sun.sunrise)};width:${pct(sun.sunset-sun.sunrise)}"><span>日照</span></div><div class="twilight-segment" style="left:${pct(sun.sunset)};width:${pct(sun.dusk-sun.sunset)}"></div><div class="night-segment" style="left:${pct(sun.dusk)};width:${pct(1440-sun.dusk)}"><span>夜间禁行</span></div>`;
  els.safeLayer.innerHTML = day.windows.map(w => `<div class="safe-segment" style="left:${pct(w.start)};width:${pct(w.duration)}" title="${fmtTime(w.start)}–${fmtTime(w.end)}"></div>`).join('');
  els.blockedLayer.innerHTML = day.blockedWindows.map(w => `<div class="blocked-segment" style="left:${pct(w.start)};width:${pct(w.duration)}" title="${fmtTime(w.start)}–${fmtTime(w.end)} 缓流但夜间禁行"></div>`).join('');
  els.markers.innerHTML = `<span class="sun-marker" style="left:${pct(sun.dawn)}"><span>曙光始 ${fmtTime(sun.dawn)}</span></span><span class="sun-marker end" style="left:${pct(sun.dusk)}"><span>暮光终 ${fmtTime(sun.dusk)}</span></span>`;
  if (day.windows.length) { const middle = day.windows[0].start + day.windows[0].duration / 2; els.ship.style.left = pct(middle); els.ship.hidden = false; } else { els.ship.hidden = true; }
  els.callouts.innerHTML = day.rawWindows.length ? day.rawWindows.map((w,i) => {
    const allowed = w.end > sun.dawn && w.start < sun.dusk;
    return `<span class="time-callout${allowed ? '' : ' blocked-callout'}"><b>${allowed ? '允许' : '夜禁'} ${pad(i+1)}</b>${fmtTime(w.start)} — ${fmtTime(w.end)}</span>`;
  }).join('') : '<span class="time-callout no-passage"><b>当日无缓流窗口</b>源站没有符合流速 ≤ 1.5 节的时段</span>';
}
function render(day) {
  selected = day.iso;
  const d = day.date, sun = day.sun;
  els.picker.value = day.iso; els.readable.textContent = `${YEAR}年${pad(d.getMonth()+1)}月${pad(d.getDate())}日 · ${weekNames[d.getDay()]}`;
  els.timelineDate.textContent = `${weekShort[d.getDay()]} · ${pad(d.getDate())} ${['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][d.getMonth()]} ${YEAR}`;
  els.sunrise.textContent = fmtTime(sun.dawn); els.sunriseReal.textContent = fmtTime(sun.sunrise); els.sunsetReal.textContent = fmtTime(sun.sunset); els.sunset.textContent = fmtTime(sun.dusk);
  els.list.innerHTML = day.windows.length ? day.windows.map((w,i) => `<div class="window-row"><span class="window-status-icon">${i+1}</span><div class="window-time"><strong>${fmtTime(w.start)} — ${fmtTime(w.end)}</strong><small>${fmtDuration(w.duration)} · 航海曙暮光/日照内</small></div><div class="window-direction"><b>≤ 1.5 kn</b>C1 源站预报</div></div>`).join('') : '<div class="empty-window"><span>禁</span><div><b>当日无允许通过时间</b><small>缓流窗口未与航海曙光始至暮光终重合</small></div></div>';
  renderTimeline(day);
}
function selectDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return;
  selected = iso;
  const data = window.C1_WINDOWS_2026;
  const available = iso.startsWith(YEAR + '-') && data && Object.prototype.hasOwnProperty.call(data, iso);
  if (available) {
    render(makeDay(dateFromISO(iso)));
    return;
  }
  els.picker.value = iso;
  els.readable.textContent = iso + ' · 北京时间';
  els.timelineDate.textContent = iso;
  for (const target of [els.sunrise, els.sunriseReal, els.sunsetReal, els.sunset]) target.textContent = '—';
  for (const target of [els.safeLayer, els.blockedLayer, els.twilightLayer, els.labels, els.ticks, els.markers, els.callouts]) target.innerHTML = '';
  els.ship.hidden = true;
  els.list.innerHTML = '<div class="empty-window"><div><b>暂无数据</b><small>未收录所查日期的 C1 缓流预报，不显示通航窗口。</small></div></div>';
}
function shift(delta){
  const d = new Date(selected+'T00:00:00Z');
  d.setUTCDate(d.getUTCDate()+delta);
  selectDate(d.toISOString().slice(0,10));
}
document.querySelector('#prev-day').addEventListener('click',()=>shift(-1));
document.querySelector('#next-day').addEventListener('click',()=>shift(1));
document.querySelector('#today-button').addEventListener('click',()=>selectDate(beijingISO()));
els.picker.addEventListener('change', e => selectDate(e.target.value));
document.querySelector('.contact-close')?.addEventListener('click', e => e.currentTarget.closest('.contact-float').classList.add('is-hidden'));
selectDate(beijingISO());
