import { useEffect, useState } from "react"

function DynamicUser() {
    const [userId, setUserId] = useState(1)
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true)
                setError(null)
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${userId}`
                )
                if (!response.ok) {
                    throw new Error("Foydalanuvchi ma'lumotini yuklashda xato!")
                }
                const data = await response.json()
                setUser(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchUser()
    }, [userId])

    return (
        <div>
            <h2>Dinamik Foydalanuvchi</h2>
            <button onClick={() => setUserId(userId + 1)}>
                Keyingi foydalanuvchi
            </button>
            <p>Foydalanuvchi ID: <strong>{userId}</strong></p>

            {loading && <p>Yuklanmoqda...</p>}
            {error && <p style={{ color: "red" }}>Xato: {error}</p>}
            {user && (
                <div style={{ border: "1px solid #ccc", padding: "10px", marginTop: "10px" }}>
                    <h3>{user.name}</h3>
                    <p><strong>✉️ Email:</strong> {user.email}</p>
                    <p><strong>📞 Telefon:</strong> {user.phone}</p>
                    <p><strong>🌐 Website:</strong> {user.website}</p>
                    <p><strong>🏢 Kompaniya:</strong> {user.company?.name || "Ma'lumot yo'q"}</p>
                </div>
            )}
        </div>
    )
}

export default DynamicUser
