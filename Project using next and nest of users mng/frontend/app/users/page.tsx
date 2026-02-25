"use client";
import UserList from "@/components/UserList";
import { useEffect, useState } from "react";
import { User } from "@/types";
import { fetchUsers } from "@/lib/api";
import Link from "next/link";

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getUsers = async () => {
            const data = await fetchUsers();
            setUsers(data);
            setLoading(false);
        };

        getUsers();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        try {
            const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setUsers(users.filter(u => {
                    const uId = String(u._id || u.id);
                    return uId !== id;
                }));
            } else {
                alert('Failed to delete user');
            }
        } catch (error) {
            console.error(error);
            alert('Error deleting user');
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-500 to-purple-600">
            <nav className="bg-white backdrop-blur-md border-b border-white/20 text-blue-600 shadow-sm mb-8">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                   <Link href="/"> <h1 className="text-2xl font-bold">User Manager</h1> </Link>
                    
                </div>
            </nav>
            <main className="max-w-7xl mx-auto px-4 pb-12">
                <UserList user={users} onDelete={handleDelete} />
            </main>
        </div>
    );
}
