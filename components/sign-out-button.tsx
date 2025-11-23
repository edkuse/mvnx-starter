"use client"

import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"

export default function SignOutButton() {
  const handleSignOut = () => {
    signOut({ callbackUrl: "/auth/signin" })
  }

  return (
    <Button
      variant="outline"
      onClick={handleSignOut}
    >
      Sign Out
    </Button>
  )
}

