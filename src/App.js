import { Provider } from 'react-redux';
import store from './redux/store';
import { UserProvider } from './context/UserContext';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import UserProfile from './components/UserProfile';
import Counter from './components/Counter';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <UserProvider>
          <ThemeToggle>
            <UserProfile />
            <Counter />
          </ThemeToggle>
        </UserProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
