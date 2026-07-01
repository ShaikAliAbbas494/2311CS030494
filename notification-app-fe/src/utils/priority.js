export function getPriorityScore(notification) {
  const weight = { placement: 3, result: 2, event: 1 };
  const recency = new Date() - new Date(notification.date);
  return weight[notification.type] * 1000000000 - recency;
}

export function getTopNotifications(n, notifications) {
  return notifications
    .sort((a, b) => getPriorityScore(b) - getPriorityScore(a))
    .slice(0, n);
}
