// PDF Export Utility for Tasks
// Uses jsPDF library (can be installed via npm)

export const exportTasksToPDF = (tasks, userName = 'User') => {
  try {
    // Create PDF content as HTML
    const doc = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Tasks Report</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h1 { color: #333; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
          h2 { color: #3498db; margin-top: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          th { background-color: #3498db; color: white; font-weight: bold; }
          tr:nth-child(even) { background-color: #f9f9f9; }
          .priority-high { color: #e74c3c; font-weight: bold; }
          .priority-medium { color: #f39c12; font-weight: bold; }
          .priority-low { color: #27ae60; font-weight: bold; }
          .status-completed { color: #27ae60; }
          .status-pending { color: #e74c3c; }
          .summary { margin-top: 30px; padding: 15px; background-color: #ecf0f1; border-radius: 5px; }
          .date { color: #999; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>📋 Task Report for ${userName}</h1>
        <p class="date">Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
        
        <h2>Task Summary</h2>
        <table>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Deadline</th>
          </tr>
          ${tasks.map(task => `
            <tr>
              <td><strong>${escapeHtml(task.title)}</strong></td>
              <td>${escapeHtml(task.description || '-')}</td>
              <td>${task.category || '-'}</td>
              <td class="priority-${task.priority}">${task.priority}</td>
              <td class="status-${task.status}">${task.status}</td>
              <td>${task.deadline ? new Date(task.deadline).toLocaleDateString() : '-'}</td>
            </tr>
          `).join('')}
        </table>

        <div class="summary">
          <h2>Statistics</h2>
          <p><strong>Total Tasks:</strong> ${tasks.length}</p>
          <p><strong>Completed:</strong> ${tasks.filter(t => t.status === 'completed').length}</p>
          <p><strong>Pending:</strong> ${tasks.filter(t => t.status === 'pending').length}</p>
          <p><strong>High Priority:</strong> ${tasks.filter(t => t.priority === 'high').length}</p>
          <p><strong>Medium Priority:</strong> ${tasks.filter(t => t.priority === 'medium').length}</p>
          <p><strong>Low Priority:</strong> ${tasks.filter(t => t.priority === 'low').length}</p>
        </div>
      </body>
      </html>
    `;

    // Create a blob from the HTML
    const blob = new Blob([doc], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);

    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = url;
    link.download = `tasks_report_${new Date().getTime()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error('Failed to export tasks to PDF:', error);
    return false;
  }
};

export const exportSingleTaskToPDF = (task, userName = 'User') => {
  try {
    const doc = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${task.title}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; max-width: 800px; }
          h1 { color: #333; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
          .section { margin: 20px 0; }
          .label { font-weight: bold; color: #666; display: inline-block; min-width: 150px; }
          .value { color: #333; }
          .priority-high { color: #e74c3c; }
          .priority-medium { color: #f39c12; }
          .priority-low { color: #27ae60; }
          .date { color: #999; font-size: 12px; }
          .tags { margin-top: 10px; }
          .tag { display: inline-block; background-color: #3498db; color: white; padding: 5px 10px; margin-right: 5px; border-radius: 3px; }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(task.title)}</h1>
        <p class="date">Generated on ${new Date().toLocaleDateString()} | User: ${userName}</p>

        <div class="section">
          <div><span class="label">Description:</span> <span class="value">${escapeHtml(task.description || 'No description')}</span></div>
          <div><span class="label">Category:</span> <span class="value">${task.category || 'N/A'}</span></div>
          <div><span class="label">Priority:</span> <span class="value priority-${task.priority}">${task.priority}</span></div>
          <div><span class="label">Status:</span> <span class="value">${task.status}</span></div>
          <div><span class="label">Deadline:</span> <span class="value">${task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}</span></div>
        </div>

        ${task.tags && task.tags.length > 0 ? `
          <div class="section">
            <div class="label">Tags:</div>
            <div class="tags">
              ${task.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        ${task.comments && task.comments.length > 0 ? `
          <div class="section">
            <h3>Comments (${task.comments.length})</h3>
            ${task.comments.map(comment => `
              <div style="margin-bottom: 15px; padding: 10px; background-color: #f9f9f9; border-radius: 5px;">
                <strong>${comment.user?.name || 'Unknown'}</strong> - ${new Date(comment.createdAt).toLocaleDateString()}
                <p>${escapeHtml(comment.text)}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </body>
      </html>
    `;

    const blob = new Blob([doc], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${task.title.replace(/\s+/g, '_')}_${new Date().getTime()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error('Failed to export task to PDF:', error);
    return false;
  }
};

// Helper function to escape HTML special characters
const escapeHtml = (text) => {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
};

// Export as CSV
export const exportTasksToCSV = (tasks, fileName = 'tasks.csv') => {
  try {
    const headers = ['Title', 'Description', 'Category', 'Priority', 'Status', 'Deadline', 'Tags'];
    const rows = tasks.map(task => [
      `"${(task.title || '').replace(/"/g, '""')}"`,
      `"${(task.description || '').replace(/"/g, '""')}"`,
      task.category || '',
      task.priority || '',
      task.status || '',
      task.deadline ? new Date(task.deadline).toLocaleDateString() : '',
      task.tags ? `"${task.tags.join(', ')}"` : ''
    ]);

    const csv = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error('Failed to export tasks to CSV:', error);
    return false;
  }
};
