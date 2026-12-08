/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const today = `${year}-${month}-${day}`;
  const counts = {};

  for (const task of tasks) {
    if (
      task.done === true ||
      typeof task.due !== 'string' ||
      task.due.length === 0 ||
      task.due >= today
    ) {
      continue;
    }

    const assignee =
      typeof task.assignee === 'string' ? task.assignee.trim() || 'Chưa giao' : 'Chưa giao';
    const count = Object.prototype.hasOwnProperty.call(counts, assignee)
      ? counts[assignee]
      : 0;
    Object.defineProperty(counts, assignee, {
      value: count + 1,
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }

  return counts;
}
module.exports = { countOverdueByAssignee };
