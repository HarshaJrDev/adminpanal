
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableRow, TableCell, TableBody } from "@/components/ui/table";
import { Plus, Search, AlertTriangle } from "lucide-react";

const InventoryDashboard = () => {
    const inventory = [
        {
            id: 1,
            name: "Tomatoes",
            category: "Vegetables",
            quantity: 12,
            unit: "kg",
            threshold: 5,
        },
        {
            id: 2,
            name: "Mozzarella Cheese",
            category: "Dairy",
            quantity: 2,
            unit: "kg",
            threshold: 3,
        },
    ];

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Inventory</h2>
                <Button>
                    <Plus className="w-4 h-4 mr-2" /> Add Item
                </Button>
            </div>

            <div className="flex gap-4">
                <Input placeholder="Search inventory..." className="w-full" />
                <Button variant="outline">
                    <Search className="w-4 h-4" />
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableCell>Item</TableCell>
                                <TableCell>Category</TableCell>
                                <TableCell>Quantity</TableCell>
                                <TableCell>Status</TableCell>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {inventory.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>{item.category}</TableCell>
                                    <TableCell>
                                        {item.quantity} {item.unit}
                                    </TableCell>
                                    <TableCell>
                                        {item.quantity <= item.threshold ? (
                                            <span className="flex items-center text-red-600">
                                                <AlertTriangle className="w-4 h-4 mr-1" /> Low Stock
                                            </span>
                                        ) : (
                                            <span className="text-green-600">Sufficient</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default InventoryDashboard;
