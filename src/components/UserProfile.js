import { useContext } from 'react';
import { useSelector } from 'react-redux';
import { UserContext } from '../context/UserContext';
import Button from './Button';

// Reads from BOTH Context API (user) and Redux (count)
const UserProfile = () => {
  const { user, setUser } = useContext(UserContext);
  const count = useSelector((state) => state.count);

  return (
    <section>
      <h2>Welcome, {user}!</h2>
      <p>{user} has a count of {count}</p>
      <Button
        label={user === 'Guest' ? 'Login' : 'Logout'}
        onClick={() => setUser(user === 'Guest' ? 'Rahmooz' : 'Guest')}
      />
    </section>
  );
};

export default UserProfile;
