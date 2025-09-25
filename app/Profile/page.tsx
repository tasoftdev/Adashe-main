"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import AppLayout from "@/components/layout/app-layout"

export default function ProfilePage() {
  // Example user data (replace with real data from your backend)
  const user = {
    name: "Tosan Agbeyi",
    email: "agbeyi1234@gmail.com",
    phone: "+234 9163865424",
    group: "Adashe Group A",
    role: "Member",
    joinedAt: "2024-02-10",
    contributions: 250000,
    loans: 50000,
  }

  // Initials generator (safe version)
  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((n) => n[0]?.toUpperCase() || "")
    .join("")
    .slice(0, 2)

  return (
    <AppLayout>
      <div className="relative min-h-screen p-6 overflow-hidden">
        {/* Gradient background with glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-white to-blue-100" />
        <div className="absolute top-[-5rem] left-[-5rem] w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-6rem] right-[-6rem] w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

        {/* Profile Content */}
        <div className="relative max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="flex flex-col items-center text-center p-6">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarFallback className="text-xl font-bold bg-green-600 text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-gray-500">{user.phone}</p>
              <Button className="mt-4">Edit Profile</Button>
            </CardContent>
          </Card>

          {/* Membership Info */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Membership Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Group</p>
                <p className="font-medium">{user.group}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-medium">{user.role}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Joined</p>
                <p className="font-medium">{user.joinedAt}</p>
              </div>
            </CardContent>
          </Card>

          {/* Financial Summary */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Financial Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Total Contributions</p>
                <p className="text-lg font-bold text-green-600">
                  ₦{user.contributions.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Loans Taken</p>
                <p className="text-lg font-bold text-red-600">
                  ₦{user.loans.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
