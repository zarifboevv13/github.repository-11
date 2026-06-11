import { useEffect } from "react"

function Salom() {
    useEffect(() => {
        
        console.log("Salom componenti yaratildi")

         document.title = "Salom!"
    }, [])    

   

    return  <h1>Salom</h1>
}   

export default Salom;