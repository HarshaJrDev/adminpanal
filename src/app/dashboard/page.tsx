'use client'

import { useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line,
} from 'recharts'
import {
    BarChart4,
    LineChart as LineChartIcon,
    AlarmClock,
    ShoppingCart,
    Users,
    Table2,
    Plus,
    LayoutDashboard,
    ClipboardList,
} from 'lucide-react'

const summaryStats = [
    { title: 'Orders', value: 128, icon: <ShoppingCart className="w-5 h-5 text-blue-400" /> },
    { title: 'Sales', value: '₹12,450', icon: <BarChart4 className="w-5 h-5 text-green-400" /> },
    { title: 'Customers', value: 8, icon: <Users className="w-5 h-5 text-purple-400" /> },
]

const revenueData = [
    { name: 'Mon', revenue: 2000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 1800 },
    { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 1890 },
    { name: 'Sat', revenue: 2390 },
    { name: 'Sun', revenue: 3490 },
]

const topItems = [
    { name: 'Burger', sales: 120 },
    { name: 'Pizza', sales: 95 },
    { name: 'Fries', sales: 80 },
    { name: 'Wrap', sales: 60 },
    { name: 'Shake', sales: 40 },
]

const lowStock = ['Tomato Sauce', 'Cheese Slices', 'Lettuce', 'Wraps']

const tables = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    status: i % 3 === 0 ? 'Occupied' : 'Available',
}))

export default function FullDashboard() {
    useEffect(() => {
        document.body.style.overflow = 'auto'
    }, [])

    return (
        <ScrollArea className="h-full">
            <div className="p-6 space-y-8 bg-gradient-to-b from-slate-950 via-black to-slate-900 text-white min-h-screen">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <LayoutDashboard className="w-7 h-7 text-blue-500" />
                    <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {summaryStats.map((stat) => (
                        <Card
                            key={stat.title}
                            className="bg-white/5 border border-white/10 backdrop-blur-xl shadow-inner hover:scale-[1.02] transition-transform"
                        >
                            <CardContent className="p-5 flex items-center gap-4">
                                <div className="p-2 bg-white/10 rounded-full">{stat.icon}</div>
                                <div>
                                    <p className="text-sm text-gray-400">{stat.title}</p>
                                    <h2 className="text-xl font-bold">{stat.value}</h2>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Weekly Revenue */}
                <Card className="bg-white/5 border border-white/10 shadow-lg backdrop-blur-xl">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <LineChartIcon className="w-5 h-5 text-cyan-400" />
                            <h2 className="text-lg font-semibold">Weekly Revenue</h2>
                        </div>
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={revenueData}>
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip />
                                <Line type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={3} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Top Selling Items */}
                <Card className="bg-white/5 border border-white/10 shadow-lg backdrop-blur-xl">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <BarChart4 className="w-5 h-5 text-lime-400" />
                            <h2 className="text-lg font-semibold">Top Selling Items</h2>
                        </div>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={topItems}>
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip />
                                <Bar dataKey="sales" fill="#4ade80" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Low Stock Alerts */}
                <Card className="bg-red-900/20 border border-red-700">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                            <AlarmClock className="w-5 h-5 text-red-400" />
                            <h2 className="text-lg font-semibold text-red-300">Low Stock Alerts</h2>
                        </div>
                        <ul className="list-disc pl-6 space-y-1 text-red-300">
                            {lowStock.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Table Status */}
                <Card className="bg-white/5 border border-white/10 shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Table2 className="w-5 h-5 text-orange-400" />
                            <h2 className="text-lg font-semibold">Table Status</h2>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                            {tables.map((table) => (
                                <div
                                    key={table.id}
                                    className={`rounded-xl text-center py-3 text-sm font-medium transition-all ${table.status === 'Occupied'
                                            ? 'bg-red-700/60 text-white'
                                            : 'bg-green-700/40 text-green-100'
                                        }`}
                                >
                                    Table {table.id}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="flex gap-4 flex-wrap mt-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="mr-2 h-4 w-4" /> Add Order
                    </Button>
                    <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                        <Table2 className="mr-2 h-4 w-4" /> Assign Table
                    </Button>
                    <Button variant="ghost" className="text-slate-400 hover:text-white">
                        <ClipboardList className="mr-2 h-4 w-4" /> View Reports
                    </Button>
                </div>
            </div>
        </ScrollArea>
    )
}
