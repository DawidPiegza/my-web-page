import React, { createContext, useState, useCallback } from 'react'

export interface IWebsiteLanguage {
  appLanguage: 'PL' | 'ENG'
}

export type WebsiteLanguageContextType = {
  language: IWebsiteLanguage
  setPlLanguage: () => void
  setEngLanguage: () => void
}

const defaultLanguage: IWebsiteLanguage = { appLanguage: 'ENG' }

export const AppLanguageContext = createContext<WebsiteLanguageContextType>({
  language: defaultLanguage,
  setPlLanguage: () => {},
  setEngLanguage: () => {},
})

const AppLanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<IWebsiteLanguage>(defaultLanguage)

  const setPlLanguage = useCallback(() => {
    setLanguage(() => ({
      appLanguage: 'PL',
    }))
  }, [])

  const setEngLanguage = useCallback(() => {
    setLanguage(() => ({
      appLanguage: 'ENG',
    }))
  }, [])

  return (
    <AppLanguageContext.Provider
      value={{ language, setPlLanguage, setEngLanguage }}
    >
      {children}
    </AppLanguageContext.Provider>
  )
}

export default AppLanguageProvider
