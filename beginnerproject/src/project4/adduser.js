import { useEffect, useState } from 'react';
import { UserProfile, fetchUsers } from './userProfile'; // make sure fetchUsers is exported
import { v4 as uuidv4 } from 'uuid';

const UserProfileForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [status, setStatus] = useState('');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      const usersList = await fetchUsers();
      setUsers(usersList);
    };
    getUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userId = uuidv4();

    if (!profilePicFile) {
      alert('Please upload a profile picture');
      return;
    }

    setStatus('Saving...');
    try {
      const userData = { name, email, phone };
      await UserProfile(userId, userData, profilePicFile);
      setStatus('User data saved successfully!');
      setName('');
      setEmail('');
      setPhone('');
      setProfilePicFile(null);

      // Fetch updated list
      const updatedUsers = await fetchUsers();
      setUsers(updatedUsers);
    } catch (err) {
      console.error('Error saving user profile:', err);
      setStatus('Failed to save user data.');
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <form onSubmit={handleSubmit} style={{ marginBottom: 40 }}>
        <h2>User Profile</h2>
        <div style={{ marginBottom: 10 }}>
          <label>Name:</label><br />
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={{ width: '100%', height: 30 }}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Email:</label><br />
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ width: '100%', height: 30 }}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Phone Number:</label><br />
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
            style={{ width: '100%', height: 30 }}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Profile Picture:</label><br />
          <input
            type="file"
            accept="image/*"
            onChange={e => setProfilePicFile(e.target.files[0])}
            required
          />
        </div>
        <div style={{ marginTop: 15, minHeight: 20 }}>{status}</div>
        <button type="submit" style={{ marginTop: 15 }}>Save</button>
      </form>

      <h3>Registered Users</h3>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id} style={{ marginBottom: 10 }}>
              <strong>{user.name}</strong><br />
              Email: {user.email}<br />
              Phone: {user.phone}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserProfileForm;
