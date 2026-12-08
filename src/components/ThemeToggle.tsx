
import { useEffect, useState } from 'react';
import { Palette, Check } from 'lucide-react';

const accentColors = [
  { name: 'Royal Blue', value: '#526B91' },
  { name: 'Purple', value: '#9274D8' },
  { name: 'Emerald', value: '#45A88A' },
  { name: 'Orange', value: '#E69A55' },
  { name: 'Rose', value: '#D77D91' },
  { name: 'Cyan', value: '#55AFC4' },
];

const ThemeToggle = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeColor, setActiveColor] = useState('#526B91');

  useEffect(() => {
    const savedColor = localStorage.getItem('accent-color') || '#526B91';

    setActiveColor(savedColor);
    document.documentElement.style.setProperty('--steel', savedColor);
    document.documentElement.style.setProperty('--brand-accent', savedColor);

    document.documentElement.classList.add('dark');
    document.documentElement.dataset.theme = 'dark';
  }, []);

  const changeColor = (color: string) => {
    setActiveColor(color);

    document.documentElement.style.setProperty('--steel', color);
    document.documentElement.style.setProperty('--brand-accent', color);

    localStorage.setItem('accent-color', color);
  };

  return (
    <div className="color-picker">
      {isOpen && (
        <div className="color-picker-panel">
          <p className="color-picker-title">CHOOSE YOUR ACCENT</p>

          <div className="color-options">
            {accentColors.map((color) => (
              <button
                key={color.value}
                type="button"
                className={`color-option ${
                  activeColor === color.value ? 'active' : ''
                }`}
                style={{ backgroundColor: color.value }}
                onClick={() => changeColor(color.value)}
                aria-label={color.name}
                title={color.name}
              >
                {activeColor === color.value && (
                  <Check size={15} color="#FFFFFF" />
                )}
              </button>
            ))}
          </div>

          <span className="color-selected">
            {accentColors.find((color) => color.value === activeColor)?.name}
          </span>
        </div>
      )}

      <button
        type="button"
        className="theme-toggle color-picker-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Choose accent colour"
        aria-expanded={isOpen}
        title="Choose accent colour"
      >
        <Palette size={19} strokeWidth={1.8} />
      </button>
    </div>
  );
};

export default ThemeToggle;
