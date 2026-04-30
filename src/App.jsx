import "./App.css"
import rasm1 from "./assets/rasm1.png"
import rasm2 from "./assets/rasm2.jpg"
import rasm3 from "./assets/rasm3.webp"
import rasm4 from "./assets/rasm4.webp"
import rasm5 from "./assets/rasm5.webp"
import rasm6 from "./assets/rasm6.webp"
import rasm7 from "./assets/rasm7.jpg"
import rasm8 from "./assets/rasm8.jpg"
import rasm9 from "./assets/rasm9.webp"
import React, { useState, useRef } from 'react'

const App = () => {
  const [open, setOpen] = useState(false);

  
  const [orderOpen, setOrderOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });

  const magazinRef = useRef(null);

  const scrollToMagazin = () => {
    magazinRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  const openMap = () => {
    window.open("https://www.google.com/maps", "_blank");
  };

  const openOrder = () => {
    setOrderOpen(true);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    alert("Zakaz qabul qilindi ✅");
    setOrderOpen(false);
    setForm({ name: "", phone: "" });
  };

  return (
    <div>
      <nav>
        <div className="logo">
          Abu<span>.Phone</span>
        </div>

        <h1 onClick={scrollToMagazin} style={{ cursor: 'pointer' }}>Magazin</h1>
        <h1>Aksesuarlar</h1>
        <h1 onClick={openMap} style={{ cursor: 'pointer' }}>Manzil</h1>

        <button className='nav-btn' onClick={() => setOpen(true)}>Sign Up</button>
      </nav>

      <div className="ota">
        <div className="bola">
           <h1 className='orta-h1'>Abu.Phone do'koniga hush kelibsiz</h1>
           <p className='orta-p'>Bu do'kondan bemalol ozingizga yoqqan telefonlarni ishonchi tarzda sotib olishingiz yoki sotishingiz mumkin.</p>
           <button className='orta-btn' onClick={scrollToMagazin}>Telefonlar</button>
         </div>
         <div className="bola1">
          <img src={rasm1} className='bola1-img'/>
         </div>
      </div>

      <h1 className='card-h1' ref={magazinRef}>TELEFONLAR</h1>



      <div className="telefonlar">
        <div className="telefonlar1">
          <div className="telefon-bola">
            <img src={rasm3} className='telefonlar-img'/>
            <h1>Iphone 17 pro max</h1>
            <h1>Narxi: 1500$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm4} className='telefonlar-img'/>
            <h1>Iphone 17 pro</h1>
            <h1>Narxi: 1450$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm5} className='telefonlar-img'/>
            <h1>Iphone 17 Air</h1>
            <h1>Narxi: 800$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm2} className='telefonlar-img'/>
            <h1>Iphone 16 pro max</h1>
            <h1>Narxi: 1250$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>
        </div>
      </div>

      

      <div className="telefonlar">
        <div className="telefonlar1">
          <div className="telefon-bola">
            <img src={rasm6} className='telefonlar-img'/>
            <h1>Iphone 16 pro</h1>
            <h1>Narxi: 1200$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm7} className='telefonlar-img'/>
            <h1>Iphone 16 Plus</h1>
            <h1>Narxi: 1000$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm2} className='telefonlar-img'/>
            <h1>Iphone 15 pro max</h1>
            <h1>Narxi: 1150$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm2} className='telefonlar-img'/>
            <h1>Iphone 15 pro</h1>
            <h1>Narxi: 1110$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>
        </div>
      </div>

      <div className="telefonlar">
        <div className="telefonlar1">
          <div className="telefon-bola">
            <img src={rasm6} className='telefonlar-img'/>
            <h1>Iphone 16 pro</h1>
            <h1>Narxi: 1200$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm7} className='telefonlar-img'/>
            <h1>Iphone 16 Plus</h1>
            <h1>Narxi: 1000$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm9} className='telefonlar-img'/>
            <h1>Iphone 11 pro max</h1>
            <h1>Narxi: 250$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>

          <div className="telefon-bola">
            <img src={rasm8} className='telefonlar-img'/>
            <h1>Iphone 11 pro</h1>
            <h1>Narxi: 220$</h1>
            <button className='telefonlar-btn' onClick={openOrder}>Sotib Olish</button>
          </div>
        </div>
      </div>

      {/* ORDER MODAL */}
      {orderOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Zakaz berish</h2>
            <form onSubmit={handleSubmitOrder}>
              <input 
                type="text" 
                placeholder="Ism" 
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required 
              />
              <input 
                type="text" 
                placeholder="Telefon raqam" 
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required 
              />
              <button type="submit">Zakaz berish</button>
            </form>
            <button className="close-btn" onClick={() => setOrderOpen(false)}>X</button>
          </div>
        </div>
      )}

      {/* SIGNUP MODAL */}
      {open && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Ro‘yxatdan o‘tish</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              alert("Ro'yxatdan o'tdingiz ✅");
              setOpen(false);
            }}>
              <input type="text" placeholder="Ism" required />
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Parol" required />
              <button type="submit">Yuborish</button>
            </form>
            <button className="close-btn" onClick={() => setOpen(false)}>X</button>
          </div>
        </div>
      )}

      <div className="box">
        <div className="logo">
          Abu<span>.Phone</span>
        </div>
        <h1>Telefon : +998 (93)-552-81-01</h1>
        <h1>Telegram : @ruziyev9</h1>
        <h1>Instagram : Abu.Phone</h1>
      </div>
    </div>
  )
}

export default App