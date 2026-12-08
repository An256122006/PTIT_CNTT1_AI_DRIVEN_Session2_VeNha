/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const allCount = tasks.length;
  const doneCount = tasks.filter(task => task.done === true).length;
  const activeCount = allCount - doneCount;
  const normalized =
    typeof current === 'string' ? current.trim().toLowerCase() : '';
  const selected =
    normalized === 'active' || normalized === 'done' ? normalized : 'all';

  const allTab = `Tất cả (${allCount})`;
  const activeTab = `Đang làm (${activeCount})`;
  const doneTab = `Đã xong (${doneCount})`;

  const tabs = {
    all: `[${allTab}]`,
    active: `[${activeTab}]`,
    done: `[${doneTab}]`,
  };

  return [
    selected === 'all' ? tabs.all : allTab,
    selected === 'active' ? tabs.active : activeTab,
    selected === 'done' ? tabs.done : doneTab,
  ].join(' · ');
}
module.exports = { renderTabs };
