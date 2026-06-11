import { useState, useEffect } from "react";

function FoydalanuvchiKarti() {
  const [foydalanuvchi, setFoydalanuvchi] = useState(null);
  const [yuklanmoqda, setYuklanmoqda] = useState(true);
  const [xato, setXato] = useState(null);

  useEffect(() => {
    async function malumotYukla() {
      try {
        setYuklanmoqda(true);

        const javob = await fetch("https://jsonplaceholder.typicode.com/users/1");

        const malumot = await javob.json();

        setFoydalanuvchi(malumot);
      } catch (err) {
        setXato("Ma'lumot yuklanmadi");
      } finally {
        setYuklanmoqda(false);
      }
    }

    malumotYukla();
  }, []);

  if (yuklanmoqda) return <p> Yuklanmoqda...</p>;
  if (xato) return <p>❌ {xato}</p>;

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "8px" }}>
      <h2>{foydalanuvchi.name}</h2>
      <p>📟 Email: {foydalanuvchi.email}</p>
      <p>📞 Tel: {foydalanuvchi.phone}</p>
      <p>🌐 Sayt: {foydalanuvchi.website}</p>
    </div>
  );
}

export default FoydalanuvchiKarti;