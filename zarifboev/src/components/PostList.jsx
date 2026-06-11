import { useEffect, useState } from "react"

function PostList() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true)
                setError(null)
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts?_limit=10"
                )
                if (!response.ok) {
                    throw new Error("Postlarni yuklashda xato!")
                }
                const data = await response.json()
                setPosts(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    if (loading) return <div><h2>Yuklanmoqda...</h2></div>
    if (error) return <div><h2 style={{ color: "red" }}>Xato: {error}</h2></div>

    return (
        <div>
            <h2>Post ro'yxati (10 ta)</h2>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <strong>{post.title}</strong>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default PostList
