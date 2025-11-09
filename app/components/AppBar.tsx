'use client'
import { signIn, signOut, useSession } from 'next-auth/react'
import React from 'react'

function AppBar() {
    const session = useSession()
  return (
    <div className='flex justify-between  '>
        <div className="mojo">
            Mojo
        </div>
        {session.data?.user && <button className='m-2 p-2 bg-blue-300' onClick={()=> signOut()}>Log Out</button>}
        {!session.data?.user && <button className='m-2 p-2 bg-blue-300' onClick={()=> signIn()}>Log In</button>}
    </div>
  )
}

export default AppBar