import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ms from './locales/ms.json'
import zh from './locales/zh.json'
import ta from './locales/ta.json'
export const resources = {en:{translation:en},ms:{translation:ms},zh:{translation:zh},ta:{translation:ta}}
const supportedLanguages=Object.keys(resources)
const savedLanguage=()=>{try{const value=localStorage.getItem('sos-language');return value&&supportedLanguages.includes(value)?value:'en'}catch{return 'en'}}
void i18n.use(initReactI18next).init({resources, lng:savedLanguage(), fallbackLng:'en', interpolation:{escapeValue:false}}).then(()=>{document.documentElement.lang=i18n.resolvedLanguage||'en'})
i18n.on('languageChanged', value => {document.documentElement.lang=value;try{localStorage.setItem('sos-language',value)}catch{/* Language switching still works for this visit. */}})
