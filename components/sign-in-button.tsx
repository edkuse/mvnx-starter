"use client"

import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"

export default function SignInButton() {
  const handleSignIn = () => {
    signIn("microsoft-entra-id", { callbackUrl: "/" })
  }

  return (
    <Button
      onClick={handleSignIn}
      className="w-full"
      size="lg"
    >
      Sign in with Microsoft
    </Button>
  )
}

