import { useState } from 'react';
import { ThemeWrapper } from './components/ThemeWrapper';
import { ThemeContext } from './context/ThemeContext';
import { Header } from './components/Header';

type Theme = 'light' | 'dark';

function App() {
  const [theme, setTheme] = useState<Theme>('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeWrapper theme={theme}>
        <Header />
        <h1>Моё приложение</h1>
      </ThemeWrapper>
    </ThemeContext.Provider>
  );
}

export default App;