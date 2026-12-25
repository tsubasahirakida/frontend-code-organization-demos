// 配色の選択。system は「OS に合わせる」
export type Theme = 'system' | 'light' | 'dark'

export const THEME_KEY = 'theme'

// 保存されている選択を読む。localStorage が使えない環境では system にする
export function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

export function saveTheme(theme: Theme) {
  try {
    if (theme === 'system') {
      localStorage.removeItem(THEME_KEY)
    } else {
      localStorage.setItem(THEME_KEY, theme)
    }
  } catch {
    // 保存できなくても、画面の切り替えはできる
  }
}

// <html> の data-theme に反映する。system のときは属性を外す
export function applyTheme(theme: Theme) {
  if (theme === 'system') {
    delete document.documentElement.dataset.theme
  } else {
    document.documentElement.dataset.theme = theme
  }
}
