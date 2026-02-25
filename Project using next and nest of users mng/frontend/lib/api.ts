

const API_BASE_URL = '/api';

export async function fetchUsers() {
    const response = await fetch(`${API_BASE_URL}/users`)

    if (!response.ok) {
        throw new Error('Failed to fetch users')
    }
    return response.json()
}

export async function fetchUserById(id: string | number) {
    const response = await fetch(`${API_BASE_URL}/users/${id}`)

    if (!response.ok) {
        throw new Error('Failed to fetch user')
    }
    return response.json()
}