import React from 'react'
import { createRoot } from 'react-dom/client'
import LoginWidget from './LoginWidget'

function mount(){
  const el = document.getElementById('react-login')
  if(el){
    const root = createRoot(el)
    root.render(<LoginWidget />)
  }
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', mount)
}else{
  mount()
}
