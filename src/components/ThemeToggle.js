import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import Button from './Button';

const ThemeToggle = ({ children }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const style = {
    background: theme === 'light' ? '#ffffff' : '#1f2937',
    color: theme === 'light' ? '#111827' : '#f9fafb',
    padding: 24,
    minHeight: 320,
    borderRadius: 10,
    border: '1px solid #d1d5db',
  };

  return (
    <div style={style}>
      <p>Current theme: <b>{theme}</b></p>
      <Button label="Toggle Theme" onClick={toggleTheme} />
      {children}
    </div>
  );
};

export default ThemeToggle;
