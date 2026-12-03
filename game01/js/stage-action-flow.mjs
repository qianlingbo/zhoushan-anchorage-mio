export function hasStageChoice(beat) {
  return !!(beat?.dynamicFinalChoices || beat?.choices?.length);
}

// 不跨过命运选择；纯开场旁白让位给第一个可玩的动作。
export function getStageEntry(beats) {
  const entry = beats.findIndex((beat) => beat.requireAction || hasStageChoice(beat));
  return Math.max(0, entry);
}

export function getStageOutcome(beats, fromIndex) {
  const reveals = [];
  for (let index = fromIndex + 1; index < beats.length; index++) {
    if (beats[index].revealClue) reveals.push(index);
    if (hasStageChoice(beats[index]) || beats[index].requireAction) return { index, reveals };
  }
  return { index: -1, reveals };
}

export function briefStageText(text = '', maxLength = 64) {
  const first = text.split(/(?<=[。！？])/u)[0];
  return first.length > maxLength ? `${first.slice(0, maxLength - 1)}…` : first;
}
