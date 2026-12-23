
'use client'

import { BiMoon, BiSun } from 'react-icons/bi'
import { useTheme } from '../../context/ThemeProvider'

export default function ThemeButton() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="تغییر تم"
    >
      {theme === 'light' ? (
        <BiMoon size={20} />
      ) : (
        <BiSun size={20} />
      )}
    </button>
  )
}
