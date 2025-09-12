import { Link, Outlet } from 'react-router-dom';
import { HomeIcon, MapIcon, BuildingOffice2Icon, ShieldCheckIcon, InboxIcon, ChatBubbleLeftIcon, ArrowLeftOnRectangleIcon } from '@heroicons/react/24/outline';

export default function Admindashboard() {
  const navLinks = [
    { to: 'Addstates', label: 'Add States', icon: MapIcon },
    { to: 'Addcity', label: 'Add City', icon: BuildingOffice2Icon },
    { to: 'Addarea', label: 'Add Area', icon: HomeIcon },
    { to: 'Addpolice', label: 'Add Police', icon: ShieldCheckIcon },
    { to: 'Viewcomplaints', label: 'View Complaints', icon: InboxIcon },
    { to: 'Viewfeedback', label: 'View Feedback', icon: ChatBubbleLeftIcon },
    { to: '/', label: 'Logout', icon: ArrowLeftOnRectangleIcon }
  ];

  return (
    <div className="bg-slate-100 w-screen h-screen antialiased text-slate-700 selection:bg-blue-600 selection:text-white">
      <div className="flex h-full">

        {/* Sidebar menu */}
        <aside className="bg-gray-900 w-64 h-full overflow-y-auto shadow-lg">
          {/* Logo Section */}
          <div className="my-6 px-6">
            <h1 className="text-2xl font-bold text-white">
              Admin<span className="text-blue-500">Dashboard</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">Manage the system</p>
          </div>

          {/* Navigation */}
          <nav className="px-4 mt-6">
            <ul className="space-y-2">
              {navLinks.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex items-center gap-3 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-blue-600 rounded-md transition-all"
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg shadow-md"><br></br>
            <h1 className="text-xl text-center font-bold text-gray-900 mb-2">Welcome to <span className='text-blue-600'>Admin</span> Dashboard</h1>
            <div className="mt-6">
              <Outlet />
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}
