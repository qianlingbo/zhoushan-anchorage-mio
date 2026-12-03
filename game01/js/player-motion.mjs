export function smoothMoveVelocity(velocity, target, dt) {
  const response = target === 0 || velocity * target < 0 ? 22 : 16;
  const next = velocity + (target - velocity) * (1 - Math.exp(-response * dt));
  return target === 0 && Math.abs(next) < 0.004 ? 0 : next;
}

export function getStridePose(player, height) {
  const grounded = player.jumpY <= 0 && !player.onCloud && !(player.cloudBlend > 0.02) && !player.flipProgress;
  const strength = grounded ? Math.min(1, Math.abs(player.vx) / 0.28) : 0;
  const phase = player.walkPhase || 0;
  return {
    // 四帧完整循环包含两次收腿，不再遗漏第一帧或三帧高速乱序。
    frame: Math.floor(phase * 2 / Math.PI) % 4,
    bob: -Math.abs(Math.sin(phase)) * Math.min(4, height * 0.018) * strength,
    lean: player.facing * 0.035 * strength
  };
}
