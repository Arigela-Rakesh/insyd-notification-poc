import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://localhost:5000';

function App() {
  const [notifications, setNotifications] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('1');
  const [eventForm, setEventForm] = useState({
    type: 'like',
    sourceUserId: '2',
    targetUserId: '1'
  });

  useEffect(() => {
    fetchUsers();
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(interval);
  }, [selectedUser]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_BASE}/users`);
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(`${API_BASE}/notifications/${selectedUser}`);
      setNotifications(response.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const createEvent = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/events`, eventForm);
      setTimeout(fetchNotifications, 1000);
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(`${API_BASE}/notifications/${notificationId}/read`);
      fetchNotifications();
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  return (
    <div className="app">
      <h1>Insyd Notifications POC</h1>
      
      <div className="user-selector">
        <label>View notifications for: </label>
        <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
          {users.map(user => (
            <option key={user.userId} value={user.userId}>
              {user.username}
            </option>
          ))}
        </select>
      </div>

      <div className="event-form">
        <h3>Trigger Event</h3>
        <form onSubmit={createEvent}>
          <select 
            value={eventForm.type} 
            onChange={(e) => setEventForm({...eventForm, type: e.target.value})}
          >
            <option value="like">Like</option>
            <option value="comment">Comment</option>
            <option value="follow">Follow</option>
            <option value="post">New Post</option>
          </select>
          
          <select 
            value={eventForm.sourceUserId} 
            onChange={(e) => setEventForm({...eventForm, sourceUserId: e.target.value})}
          >
            {users.map(user => (
              <option key={user.userId} value={user.userId}>
                From: {user.username}
              </option>
            ))}
          </select>
          
          <select 
            value={eventForm.targetUserId} 
            onChange={(e) => setEventForm({...eventForm, targetUserId: e.target.value})}
          >
            {users.map(user => (
              <option key={user.userId} value={user.userId}>
                To: {user.username}
              </option>
            ))}
          </select>
          
          <button type="submit">Create Event</button>
        </form>
      </div>

      <div className="notifications">
        <h3>Notifications ({notifications.length})</h3>
        {notifications.length === 0 ? (
          <p>No notifications</p>
        ) : (
          notifications.map(notification => (
            <div 
              key={notification._id} 
              className={`notification ${notification.status}`}
              onClick={() => notification.status === 'unread' && markAsRead(notification._id)}
            >
              <div className="notification-content">{notification.content}</div>
              <div className="notification-meta">
                <span className="type">{notification.type}</span>
                <span className="time">{new Date(notification.createdAt).toLocaleString()}</span>
                <span className="status">{notification.status}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;