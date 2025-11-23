import { redirect } from "next/navigation"
import { auth } from "@/auth"
import SignInButton from "@/components/sign-in-button"

export default async function SignInPage() {
  const session = await auth()

  if (session) {
    redirect("/")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Welcome</h1>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to your account to continue
          </p>
        </div>
        <div className="rounded-lg bg-white p-8 shadow-sm">
          <SignInButton />
        </div>
      </div>
    </div>
  )
}

