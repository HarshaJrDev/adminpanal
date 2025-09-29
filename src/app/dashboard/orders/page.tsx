'use client'

import { useState } from "react"
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { format } from "date-fns"
import {
    ClipboardList, X, Check, Eye, RefreshCcw, Printer
} from 'lucide-react'

const orders = [
    {
        id: 'ORD9001',
        date: new Date('2025-07-10T14:45:00'),
        type: 'Dine-in',
        status: 'Pending',
        table: 4,
        items: [
            { name: 'Margherita Pizza', qty: 2 }
        ],
        total: '₹999'
    },
    {
        id: 'ORD9002',
        date: new Date('2025-07-11T12:00:00'),
        type: 'Takeaway',
        status: 'Preparing',
        table: null,
        items: [
            { name: 'Margherita Pizza', qty: 1 }
        ],
        total: '₹499'
    },
    {
        id: 'ORD9003',
        date: new Date('2025-07-09T19:30:00'),
        type: 'Delivery',
        status: 'Completed',
        table: null,
        items: [
            { name: 'Margherita Pizza', qty: 3 }
        ],
        total: '₹1299'
    },
]

export default function OrdersDashboard() {
    const [filterStatus, setFilterStatus] = useState('')
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedDate, setSelectedDate] = useState<Date | undefined>()
    const [selectedOrder, setSelectedOrder] = useState<any>(null)

    const filteredOrders = orders.filter(order => {
        const matchesStatus = filterStatus ? order.status === filterStatus : true
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesDate = selectedDate ? format(order.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd') : true
        return matchesStatus && matchesSearch && matchesDate
    })

    return (
        <ScrollArea className="h-full">
            <div className="p-6 space-y-6 bg-gradient-to-b from-slate-950 to-slate-900 text-white min-h-screen">
                <div className="flex items-center gap-3">
                    <ClipboardList className="w-6 h-6 text-blue-500" />
                    <h1 className="text-2xl font-bold">Manage Orders - Pizza Palace</h1>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4 items-center">
                    <Input
                        placeholder="Search Order ID..."
                        className="w-48"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    <Select onValueChange={setFilterStatus}>
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Filter by Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Preparing">Preparing</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                            <SelectItem value="Cancelled">Cancelled</SelectItem>
                            <SelectItem value="Refunded">Refunded</SelectItem>
                        </SelectContent>
                    </Select>

                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="bg-white/5 rounded-xl border border-white/10 p-2"
                    />
                </div>

                {/* Orders Table */}
                <Card className="bg-white/5 border border-white/10">
                    <CardContent className="p-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="text-white/80">Order ID</TableHead>
                                    <TableHead className="text-white/80">Type</TableHead>
                                    <TableHead className="text-white/80">Date</TableHead>
                                    <TableHead className="text-white/80">Status</TableHead>
                                    <TableHead className="text-white/80">Total</TableHead>
                                    <TableHead className="text-white/80">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredOrders.map(order => (
                                    <TableRow key={order.id}>
                                        <TableCell>{order.id}</TableCell>
                                        <TableCell>{order.type}</TableCell>
                                        <TableCell>{format(order.date, 'dd MMM yyyy')}</TableCell>
                                        <TableCell>{order.status}</TableCell>
                                        <TableCell>{order.total}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(order)}>
                                                            <Eye className="w-4 h-4 text-cyan-400" />
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent className="bg-slate-900 border border-white/10 text-white max-w-md">
                                                        <h2 className="text-xl font-bold mb-4">Order Details - {selectedOrder?.id}</h2>
                                                        <p><span className="font-semibold">Status:</span> {selectedOrder?.status}</p>
                                                        <p><span className="font-semibold">Type:</span> {selectedOrder?.type}</p>
                                                        <p><span className="font-semibold">Table:</span> {selectedOrder?.table || 'N/A'}</p>
                                                        <ul className="mt-2 list-disc ml-4">
                                                            {selectedOrder?.items.map((item: any, idx: number) => (
                                                                <li key={idx}>{item.qty} × {item.name}</li>
                                                            ))}
                                                        </ul>
                                                        <div className="flex flex-wrap gap-3 mt-4">
                                                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                                                <Check className="w-4 h-4 mr-2" /> Mark Completed
                                                            </Button>
                                                            <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                                                                <RefreshCcw className="w-4 h-4 mr-2" /> Refund
                                                            </Button>
                                                            <Button size="sm" className="bg-red-600 hover:bg-red-700">
                                                                <X className="w-4 h-4 mr-2" /> Cancel
                                                            </Button>
                                                            <Button size="sm" variant="outline">
                                                                <Printer className="w-4 h-4 mr-2" /> Print
                                                            </Button>
                                                        </div>
                                                    </DialogContent>
                                                </Dialog>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </ScrollArea>
    )
}
