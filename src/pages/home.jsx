import { useEffect, useState } from 'react';
import { search } from '../service/apicalls';
import { useNavigate } from "react-router-dom"
function GitHubUserSearch() {

  const navigate = useNavigate();

  const [text, setText] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (text.trim()) {
        setLoading(true);
        search(text).then(data => {
          setUsers(data?.items || []);
          setLoading(false);
        });
      } else {
        setUsers([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [text]);

  async function getUser(user){
    navigate(user.login)
  }

  return (
    <div style={{ width: '300px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Search GitHub users"
        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
      />

      {loading && <div>Loading...</div>}

      {users.length > 0 && (
        <ul style={{
          listStyle: 'none',
          padding: 0,
          marginTop: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          maxHeight: '200px',
          overflowY: 'auto',
        }}>
          {users.map(user => (
            <li
              key={user.id}
              style={{
                padding: '8px',
                borderBottom: '1px solid #eee',
                display: 'flex',
                alignItems: 'center',cursor:'pointer'
              }}
              onClick={()=>getUser(user)}
            >
              <img src={user.avatar_url} alt={user.login} width="30" style={{ borderRadius: '50%', marginRight: '10px' }} />
              {user.login}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GitHubUserSearch;
