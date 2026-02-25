import UserCard from "./UserCard";
import { User } from "@/types";

interface UserListProps {
    user: User[];
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

const UserList: React.FC<UserListProps> = ({ user, onEdit, onDelete }) => {

    const handleEdit = (id: string) => {
        if (onEdit) {
            onEdit(id);
        } else {
            window.location.href = `/users/${id}`;
        }
    }

    const handleDelete = async (id: string) => {
        if (onDelete) {
            onDelete(id);
        }
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-white mb-8">All Users</h2>
            {(!user || user.length === 0) ? (
                <div className="bg-white/90 backdrop-blur rounded-xl p-8 text-center shadow-lg">
                    <p className="text-xl text-gray-600">No Users Found</p>
                    <p className="text-gray-500 mt-2">Get started by creating a new user.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    {user.map((u) => {
                        const userId = u._id || u.id;
                        if (!userId) return null;
                        return (
                            <UserCard
                                key={String(userId)}
                                id={String(userId)}
                                name={u.name}
                                email={u.email}
                                phone={u.phone || 'N/A'}
                                address={u.address || ''}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    )
}

export default UserList