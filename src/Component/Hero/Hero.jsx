import React from "react";
import "./Hero.css";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaTruck,
  FaShieldAlt,
  FaPercent,
  FaHeadset,
  FaArrowRight,
  FaTelegram,
  FaHeart,
} from "react-icons/fa";

export default function Hero() {
  const obj = [
    {
      src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      name: "Ergonomic Laptop Stand",
      price: "$24.99",
      price1: "$34.99",
      star: "4.6 (127 reviews)",
    },
    {
      src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1998&q=80",
      name: "Wireless Noise-Cancelling Buds",
      price: "$59.99",
      price1: "$79.99",
      star: "4.9 (89 reviews)",
    },
    {
      src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      name: "Undated Academic Planner",
      price: "$12.99",
      price1: "$18.99",
      star: "4.2 (205 reviews)",
    },
    {
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      name: "Energy Boost Drink Pack (12ct)",
      price: "$19.99",
      price1: "$25.99",
      star: "4.8 (156 reviews)",
    },
  ];
  return (
    <div>
      <div className="hero" id="Home">
        <div style={{ margin: "30px" }}>
          <h1>Unlock Campus Life with LOGO</h1>
          <p>
            Discover budget-friendly gadgets, study tools, and dorm vibes that
            fit your student wallet. Fast delivery, epic deals—because acing
            exams shouldn't cost a fortune.
          </p>
          <button className="btn1">Browse Deals</button>
          <button className="btn2">Learn More</button>
        </div>
        <div className="hero-img">
          <img
            style={{ width: "100%" }}
            src="https://images.unsplash.com/photo-1577985043696-8bd54d9f093f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="hero"
            height={300}
          />
        </div>
      </div>
      <div className="hero2" id="Shop">
        <div style={{ textAlign: "center" }}>
          <h2>Hot Picks for Semester Survival</h2>
          <p>Curated just for you—grab these before they're gone.</p>
        </div>
        <div className="cards">
          {obj.map((i, index) => (
            <div className="card" key={index}>
              <span className="span1"><FaHeart color="black"/></span>
              <div className="card-img" style={{}}>
                <img
                  src={`${i.src}`}
                  alt={"Error 404"}
                  style={{ height: "100%", width: "100%" }}
                />
              </div>
              <div style={{padding:'20px'}}>
              <h3 style={{color:'black'}}>{i.name}</h3>
              <span style={{ color: "gold" }}>
                {<FaStar />}
                {<FaStar />}
                {<FaStar />}
                {<FaStar />}
                {i.name === "Laptop" ? (
                  <FaStarHalfAlt />
                ) : i.name === "Backpack" ? (
                  <FaRegStar />
                ) : (
                  <FaStar />
                )}
                {i.star}
              </span>
              <p>
                {i.price}
                <span style={{ fontSize:'15px', textDecoration: "line-through" }}>
                  {i.price1}
                </span>
              </p>
              <span
                style={{
                  background: "linear-gradient(to right, #677BE6, #744FA8)",
                  color: "#ffffff",
                  width:'100%',
                  height:'40px',display:'flex',
                  textAlign:'center',borderRadius:'21px',
                  alignItems:'center',
                  justifyContent:"center"
                }}
              >
                Add to Cart
              </span>
              </div>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          View All Products <FaArrowRight style={{fontSize:'14px'}}/>
        </p>
      </div>
      <div className="hero3" id="About">
        <div className="first">
          <h1 style={{width:'100%'}}>What Makes Logo Different?</h1>
          <p style={{width:'100%'}}>
            Founded by a group of broke college kids in 2023, Logo started as a
            dorm-room hack to score cheap tech and supplies. Today, we're your
            secret weapon for surviving finals week without the ramen-only diet.
          </p>
          <p>
            <span>
              <FaTruck />
            </span>
            Free shipping on orders $30+
          </p>
          <p>
            <span>
              <FaShieldAlt />
            </span>
            30-day hassle-free returns
          </p>
          <p>
            <span>
              <FaPercent />
            </span>
            Student discounts up to 20% off
          </p>
          <p>
            <span>
              <FaHeadset />
            </span>
            24/7 chat support (we're night owls too)
          </p>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="hero"
            style={{ width: "100%" }}
          />;
        </div>
      </div>
      <div className="hero4">
        <h2 style={{ textAlign: "center" ,fontSize:'2.5rem', color:'#2D3748'}}>What Students Are Saying</h2>
        <div className="reviews1">
          <div className="reviews">
            <i
              style={{textAlign: "center",
                color: "#818b9c",
                display: "flex",
                justifyContent: "center",
              }}
            >
              "Saved my butt during midterms—got my planner same-day. Prices are
              unbeatable!"
            </i>
            <span>- Alex R., Sophomore</span>
          </div>
          <div className="reviews">
            <i style={{ color: "#818b9c", textAlign: "center" }}>
              "The earbuds are a game-changer for noisy libraries. Logo gets
              it."
            </i>
            <span>- Jordan L., Junior</span>
          </div>
          <div className="reviews">
            <i style={{ color: "#818b9c", textAlign: "center" }}>
              "Dorm decor on a budget? Yes please. Super fast shipping too."
            </i>
            <span>- Sam K., Freshman</span>
          </div>
        </div>
      </div>
      <div className="hero5" id="Contact">
        <h2 style={{ textAlign: "center",fontSize:"" }}>Join the Logo Squad</h2>
        <p style={{ textAlign: "center" }}>
          Get first dibs on flash sales, exclusive drops, and that one gadget
          you didn't know you needed.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: 'repeat(auto-fit,minmax(200px ,1fr))',
            justifyItems: "center",
            marginTop: "20px",gap:"13px"
          }}
        >
          <input
            type="email"
            placeholder="Your campus email here..."
            style={{
              padding: "10px 10px 10px 20px",
              borderRadius: "24px",width:'100%',
              border: "1px solid #ccc",justifySelf:'end'
            }}
          />
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "24px",
              background: "#fff",
              color: "#FF6B6B",
              border: "none",
            }}
          >
            <FaTelegram/>Sign Me Up
          </button>
        </div>
      </div>
    </div>
  );
}
