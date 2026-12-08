import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

const savedTheme = window.localStorage.getItem('theme');
const initialDark = savedTheme ? savedTheme === 'dark' : true;
document.documentElement.classList.toggle('dark', initialDark);
document.documentElement.dataset.theme = initialDark ? 'dark' : 'light';

createRoot(document.getElementById("root")!).render(<App />);
