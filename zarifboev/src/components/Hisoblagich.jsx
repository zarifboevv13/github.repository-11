import { useEffect, useState } from "react";

function Hisoblagich() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("Hisoblagich componenti yaratildi")
        document.title = `Hisob: ${count}`;

}, [count]);

return (
    <div>
        <h2>Son: {count}</h2>
        <button onClick={() => setCount(count + 1)}> ➕ Qo'sh</button>
    </div>
);
}

export default Hisoblagich;