export function createRelativeSlotISO(daysFromNow, hours, minutes = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export function createOffsetMinutesISO(minutesFromNow) {
  const date = new Date(Date.now() + minutesFromNow * 60 * 1000);
  date.setSeconds(0, 0);
  return date.toISOString();
}

export function getNext7Days() {
  const days = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);

  for (let i = 0; i < 7; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dateKey = toLocalDateKey(d);
    const dayName =
      i === 0
        ? 'Today'
        : i === 1
          ? 'Tomorrow'
          : d.toLocaleDateString('en-US', { weekday: 'short' });
    const shortLabel = d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
    days.push({
      index: i,
      dateKey,
      dayName,
      shortLabel,
      fullLabel: i === 0 ? `Today, ${shortLabel}` : `${dayName}, ${shortLabel}`,
      dateObj: d,
    });
  }
  return days;
}

export function toLocalDateKey(dateInput) {
  const d = new Date(dateInput);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isSlotInPast(startIso) {
  return new Date(startIso).getTime() <= Date.now();
}

export function getSlotEndTime(startIso, durationMinutes) {
  const startMs = new Date(startIso).getTime();
  return new Date(startMs + durationMinutes * 60 * 1000).toISOString();
}

export function intervalsOverlap(startA, endA, startB, endB) {
  const a1 = new Date(startA).getTime();
  const a2 = new Date(endA).getTime();
  const b1 = new Date(startB).getTime();
  const b2 = new Date(endB).getTime();
  return a1 < b2 && b1 < a2;
}

export function hoursUntil(startIso) {
  return (new Date(startIso).getTime() - Date.now()) / (1000 * 60 * 60);
}

export function calculateCancellationRefund(credits, sessionStartIso) {
  const hrs = hoursUntil(sessionStartIso);
  if (hrs >= 2) {
    return {
      refundAmount: credits,
      percentage: 100,
      isFullRefund: true,
      reason: 'Cancelled 2+ hours before session (100% refund)',
    };
  }
  return {
    refundAmount: Math.floor(credits * 0.5),
    percentage: 50,
    isFullRefund: false,
    reason: 'Cancelled less than 2 hours before session (50% refund, rounded down)',
  };
}

export function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}
