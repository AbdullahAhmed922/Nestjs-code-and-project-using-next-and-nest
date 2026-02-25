import React from 'react';

interface UserCardProps {
    id: string;
    name: string;
    email: string;
    phone: string | number;
    address: string;
    onEdit: (id: string) => void
    onDelete: (id: string) => void
}

const UserCard: React.FC<UserCardProps> = ({ id, name, email, phone, address, onEdit, onDelete }) => {
    return (
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-white/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-4 mb-2 md:mb-1">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shrink-0">
                        {name.charAt(0).toUpperCase()}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 truncate">{name}</h3>
                </div>

                <div className="flex flex-col md:flex-row md:flex-wrap gap-2 md:gap-4 text-sm mt-3 pl-11 md:pl-0">

                    <div className="flex items-center text-gray-600 min-w-0 md:w-1/3">
                        <span className="font-semibold w-16 md:w-auto md:mr-2 shrink-0">
                            Email:
                        </span>
                        <span className="truncate" title={email}>
                            {email}
                        </span>
                    </div>

                    <div className="flex items-center text-gray-600 min-w-0 md:w-1/3">
                        <span className="font-semibold w-16 md:w-auto md:mr-2 shrink-0">
                            Phone:
                        </span>
                        <span className="truncate">
                            {phone}
                        </span>
                    </div>

                    <div className="flex items-center text-gray-600 min-w-0 md:w-1/3">
                        <span className="font-semibold w-16 md:w-auto md:mr-2 shrink-0">
                            Address:
                        </span>
                        <span className="truncate" title={address}>
                            {address}
                        </span>
                    </div>

                </div>

            </div>

            <div className="flex md:flex-col lg:flex-row gap-3 md:shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                <button
                    onClick={() => onEdit(id)}
                    className="flex-1 md:flex-none bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(id)}
                    className="flex-1 md:flex-none bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm"
                >
                    Delete
                </button>
            </div>
        </div>
    )
}

export default UserCard