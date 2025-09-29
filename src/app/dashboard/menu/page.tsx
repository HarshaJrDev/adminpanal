"use client"
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import UploadImage from '@/components/UploadImage';


const categories = ['Drinks', 'Main Course', 'Desserts', 'Vegan', 'Starters'];

export default function MenuManagement() {
    const [menuItems, setMenuItems] = useState([]);
    const [form, setForm] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Drinks',
        available: true,
        image: null
    });

    const handleSubmit = () => {
        setMenuItems([...menuItems, form]);
        setForm({ name: '', description: '', price: '', category: 'Drinks', available: true, image: null });
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Menu Management</h1>

            <Tabs defaultValue="add">
                <TabsList className="mb-4">
                    <TabsTrigger value="add">Add Item</TabsTrigger>
                    <TabsTrigger value="list">View Menu</TabsTrigger>
                </TabsList>

                <TabsContent value="add">
                    <Card className="p-4 mb-6">
                        <CardContent className="grid gap-4">
                            <Input
                                placeholder="Item Name"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                            />
                            <Textarea
                                placeholder="Description"
                                value={form.description}
                                onChange={e => setForm({ ...form, description: e.target.value })}
                            />
                            <Input
                                placeholder="Price"
                                type="number"
                                value={form.price}
                                onChange={e => setForm({ ...form, price: e.target.value })}
                            />
                            <select
                                className="p-2 rounded border"
                                value={form.category}
                                onChange={e => setForm({ ...form, category: e.target.value })}
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            <div className="flex items-center gap-2">
                                <Switch
                                    checked={form.available}
                                    onCheckedChange={() => setForm({ ...form, available: !form.available })}
                                />
                                <span>{form.available ? 'Available' : 'Unavailable'}</span>
                            </div>
                            <UploadImage onUpload={img => setForm({ ...form, image: img })} />
                            <Button onClick={handleSubmit}>Add Menu Item</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="list">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {menuItems.map((item, idx) => (
                            <Card key={idx} className="p-4">
                                <CardContent>
                                    <h2 className="text-xl font-semibold">{item.name}</h2>
                                    <p className="text-sm text-muted">{item.category}</p>
                                    <p className="my-2">{item.description}</p>
                                    <p className="font-bold">${item.price}</p>
                                    <p className={`text-sm ${item.available ? 'text-green-600' : 'text-red-600'}`}>
                                        {item.available ? 'Available' : 'Unavailable'}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
