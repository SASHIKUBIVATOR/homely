import Link from 'next/link'

export default function Account() {
  return (
    <main className="p-4 space-y-3">
      <div className="card">
        <div className="font-semibold mb-2">Account</div>
        <div className="space-y-2">
          <Link className="btn bg-gray-900 text-white w-full" href="./account/settings">Settings</Link>
          <Link className="btn bg-blue-600 text-white w-full" href="./account/profile">Edit profile</Link>
        </div>
      </div>
    </main>
  )
}
