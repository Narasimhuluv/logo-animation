import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";

const Toppings = ({ addTopping, pizza }) => {
 let toppings = [
  "mushrooms",
  "peppers",
  "onions",
  "olives",
  "extra cheese",
  "tomatoes",
 ];

 return (
  <div className="toppings container">
   <h3>Step 2: Choose Toppings</h3>
   <ul>
    {toppings.map((topping, index) => {
     let spanClass = pizza.toppings.includes(topping) ? "active" : "";
     return (
      <motion.li
       initial={{ x: "-100vw", opacity: 0 }}
       animate={{ x: "0vw", opacity: 1 }}
       transition={{
        // delay: `0.${index}`,
        // duration: 0.3,
        type: "spring",
        stiffness: 300,
       }}
       whileHover={{ scale: 1.3, originX: 0, color: "orange" }}
       key={topping}
       onClick={() => addTopping(topping)}
      >
       <span className={spanClass}>{topping}</span>
      </motion.li>
     );
    })}
   </ul>

   <Link to="/order">
    <motion.button
     initial={{ x: "-100vw" }}
     animate={{ x: "0vw" }}
     transition={{ type: "spring", stiffness: 150 }}
     whileHover={{
      scale: 1.1,
      textShadow: "0px 0px 8px red",
      boxShadow: "0px 0px 8px rgb(255, 255, 255)",
     }}
    >
     Order
    </motion.button>
   </Link>
  </div>
 );
};

export default Toppings;
