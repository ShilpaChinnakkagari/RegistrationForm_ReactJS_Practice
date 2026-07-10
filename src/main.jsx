import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Class1 from './class2div.jsx'
import Shopping  from './ChildFuncProduct.jsx'
import {RegistrationForm} from './rg.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RegistrationForm />
  
  </StrictMode>,
)


