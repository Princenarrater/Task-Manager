import React, { useState } from 'react';
import { taskAPI } from '../utils/api';
import { showError, showSuccess } from '../utils/toast';
import '../styles/taskcomments.css';

const TaskComments = ({ taskId, comments = [], currentUserId, onCommentAdded }) => {
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      showError('Comment cannot be empty');
      return;
    }

    setLoading(true);
    try {
      await taskAPI.addComment(taskId, { text: newComment });
      showSuccess('Comment added successfully!');
      setNewComment('');
      if (onCommentAdded) {
        onCommentAdded();
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add comment';
      showError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await taskAPI.deleteComment(taskId, commentId);
        showSuccess('Comment deleted successfully!');
        if (onCommentAdded) {
          onCommentAdded();
        }
      } catch (error) {
        const message = error.response?.data?.message || 'Failed to delete comment';
        showError(message);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="task-comments-container">
      <h4>Comments ({comments.length})</h4>

      <form onSubmit={handleAddComment} className="add-comment-form">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          rows="2"
          className="comment-input"
        ></textarea>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary-small"
        >
          {loading ? 'Posting...' : 'Post Comment'}
        </button>
      </form>

      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="comment-item">
              <div className="comment-header">
                <span className="comment-author">{comment.user?.name}</span>
                <span className="comment-date">{formatDate(comment.createdAt)}</span>
              </div>
              <p className="comment-text">{comment.text}</p>
              {comment.user?._id === currentUserId && (
                <button
                  onClick={() => handleDeleteComment(comment._id)}
                  className="btn-delete-comment"
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskComments;
