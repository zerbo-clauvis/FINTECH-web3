import React from 'react'

export default function LoginWidget(){
  const [user, setUser] = React.useState('')
  return (
    <div style={{display:'flex',flexDirection:'column',gap:10}}>
      <input placeholder="Nom d'utilisateur" value={user} onChange={e=>setUser(e.target.value)} style={{padding:10,borderRadius:8,border:'1px solid #e6eef8'}} />
      <button type="button" onClick={()=>alert('Demo: '+user)} style={{background:'#2563eb',color:'#fff',padding:10,borderRadius:8,border:0,cursor:'pointer'}}>Tester</button>
    </div>
  )
}
