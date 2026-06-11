import { useEffect, useState } from "react"

function Salomlashuv() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("Salomlashuv Componenti yaratildi")
    }, [count])

    return (
        <div>
            <h2>Salomlashuv: {count}</h2>
            <h1>Salom, dunyo!</h1>
        </div>
    )
}

export default Salomlashuv;