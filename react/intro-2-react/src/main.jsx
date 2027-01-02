import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      title={'Boot'}
      user={'Eder'}
      id={1}
      email={'example@email.com'}
      boot={'Steve Jobs'}
    />
  </StrictMode>,
)
