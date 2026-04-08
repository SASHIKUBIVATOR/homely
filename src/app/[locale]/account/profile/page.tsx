export default function EditProfile() {
  return (
    <main className="p-4 space-y-3">
      <div className="card space-y-2">
        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/100" className="w-16 h-16 rounded-full" />
          <div>
            <div className="font-semibold">John Gatti</div>
            <div className="text-xs text-gray-500">benten2025@gmail.com</div>
          </div>
        </div>
        <label className="label">Name</label>
        <input className="input" defaultValue="John Gatti" />
        <label className="label">Email</label>
        <input className="input" defaultValue="benten2025@gmail.com" />
        <label className="label">Password</label>
        <input className="input" type="password" defaultValue="********" />
        <label className="label">Country/Region</label>
        <select className="input"><option>UK</option><option>RU</option><option>CN</option></select>
        <button className="btn-primary mt-2">Save changes</button>
      </div>
    </main>
  )
}
