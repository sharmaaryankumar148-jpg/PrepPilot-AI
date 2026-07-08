import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from './router.jsx'
import { SessionProvider } from './auth/session.context.jsx'
import { PrepProvider } from './prep/prepReport.context.jsx'

// wraps the whole app with our two global contexts (login session + prep report state)
// before handing off to the router
const Root = () => {
  return (
    <SessionProvider>
      <PrepProvider>
        <RouterProvider router={router} />
      </PrepProvider>
    </SessionProvider>
  )
}

export default Root
