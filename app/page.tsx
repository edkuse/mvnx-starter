import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import SignOutButton from "@/components/sign-out-button"

export default async function Home() {
  const session = await auth()

  if (!session) {
    redirect("/auth/signin")
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="border-b bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#009FDB]">MVNx Starter</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={session.user?.image || undefined} />
                <AvatarFallback>
                  {session.user?.name?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-medium">{session.user?.name}</p>
                <p className="text-xs text-gray-500">{session.user?.email}</p>
              </div>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="container mx-auto flex-1 px-4 py-8">
        <div className="rounded-lg bg-white p-8 shadow-sm">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            Welcome, {session.user?.name}!
          </h2>
          <p className="mb-6 text-gray-600">
            You have successfully signed in with Microsoft Entra ID.
          </p>
          
          <div className="space-y-4">
            <div className="rounded-md border border-gray-200 p-4">
              <h3 className="mb-2 font-semibold text-gray-900">User Information</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex">
                  <dt className="w-32 font-medium text-gray-500">Name:</dt>
                  <dd className="text-gray-900">{session.user?.name || "N/A"}</dd>
                </div>
                <div className="flex">
                  <dt className="w-32 font-medium text-gray-500">Email:</dt>
                  <dd className="text-gray-900">{session.user?.email || "N/A"}</dd>
                </div>
                <div className="flex">
                  <dt className="w-32 font-medium text-gray-500">User ID:</dt>
                  <dd className="text-gray-900">{session.user?.id || "N/A"}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
