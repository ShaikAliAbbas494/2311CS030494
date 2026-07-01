

export async function fetchNotifications(status) {
  try {
    const response = await fetch(`http://4.224.186.212/evaluation-service/notifications?status=${status}`);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return [];
  }
}
