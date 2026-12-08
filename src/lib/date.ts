/** 한국 시간 기준 오늘 날짜 키 (YYYY-MM-DD) */
export function todayKey(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate(),
  ).padStart(2, "0")}`;
}

export function yesterdayKey(now: Date = new Date()): string {
  const d = new Date(now);
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export function formatNumber(n: number): string {
  return n.toLocaleString("ko-KR");
}

export function formatDateTime(ts: number): string {
  const d = new Date(ts);
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${month}/${day} ${hh}:${mm}`;
}

export function weekdayLabel(now: Date = new Date()): string {
  return ["일", "월", "화", "수", "목", "금", "토"][now.getDay()];
}

/** 룰렛 조각의 회전 각도(도)를 결과 인덱스에서 계산한다. 조각은 12시 방향부터 시계 방향. */
export function segmentRotation(index: number, total: number): number {
  const step = 360 / total;
  // 조각 중심이 12시(포인터)에 오도록
  return 360 * 4 - index * step;
}
