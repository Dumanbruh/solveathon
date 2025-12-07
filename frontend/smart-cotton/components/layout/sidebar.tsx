'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Droplets, Factory, DollarSign, Sprout, ShieldAlert, MapIcon } from 'lucide-react'

const MODULES = [
    { href: '/', id: 'water', title: 'Water Management', icon: Droplets, color: 'text-blue-500', desc: 'Soil moisture & Irrigation' },
    { href: '/water', id: 'water-2', title: 'Water Management', icon: Droplets, color: 'text-blue-500', desc: 'Soil moisture & Irrigation' },
    { href: '/quality', id: 'quality', title: 'Cotton Quality', icon: Sprout, color: 'text-green-500', desc: 'HVI Analysis' },
    { href: '/finance', id: 'finance', title: 'Market & Finance', icon: DollarSign, color: 'text-yellow-500', desc: 'Price prediction' },
    { href: '/factory', id: 'factory', title: 'Smart Factory', icon: Factory, color: 'text-gray-500', desc: 'Digital Twin' },
    { href: '/routes', id: 'routes', title: 'Route Optimization', icon: MapIcon, color: 'text-purple-500', desc: 'AI route planning' },
    { href: '/safety', id: 'safety', title: 'Safety AI', icon: ShieldAlert, color: 'text-red-500', desc: 'Safety monitoring' },
    { href: '/monitoring', id: 'monitoring', title: 'Safety Monitoring', icon: ShieldAlert, color: 'text-red-600', desc: 'Worker safety system' },
    { href: '/agronomy', id: 'agronomy', title: 'Agronomy AI', icon: Sprout, color: 'text-green-700', desc: 'Crop health insights' },
]

export default function Sidebar() {
    const pathname = usePathname()

    return (
        <aside className="w-1/3 min-w-[300px] flex flex-col gap-4 overflow-y-auto pr-2 h-full border-r border-slate-200 bg-slate-50 p-4">
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-slate-800">Smart Cotton</h1>
                <p className="text-slate-500 text-sm">AI-Driven Agriculture Platform</p>
            </div>

            <div className="grid gap-3">
                {MODULES.map((module) => {
                    const Icon = module.icon
                    // Check if active. Handle root path specially.
                    const isActive = module.href === '/' ? pathname === '/' : pathname.startsWith(module.href)

                    return (
                        <Link
                            key={module.id}
                            href={module.href}
                            className={`
                    flex items-center gap-4 p-4 rounded-xl border transition-all text-left group
                    ${isActive
                                    ? 'bg-white border-green-600 shadow-md ring-1 ring-green-600'
                                    : 'bg-white border-slate-200 hover:border-green-300 hover:shadow-sm'
                                }
                `}
                        >
                            <div className={`p-3 rounded-lg ${isActive ? 'bg-green-50' : 'bg-slate-50 group-hover:bg-green-50'}`}>
                                <Icon className={`w-6 h-6 ${module.color}`} />
                            </div>
                            <div>
                                <h3 className={`font-semibold ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                                    {module.title}
                                </h3>
                                <p className="text-xs text-slate-500">{module.desc}</p>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </aside>
    )
}