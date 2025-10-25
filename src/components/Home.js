import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
 return (
  <div className="home container">
   <motion.h2
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ type: "spring", stiffness: 150 }}
   >
    Welcome to Pizza Joint
   </motion.h2>
   <Link to="/base">
    <motion.button
     //  animate={{ scale: 1.5 }}
     whileHover={{
      scale: 1.1,
      textShadow: "0px 0px 8px red",
      boxShadow: "0px 0px 8px rgb(255, 255, 255)",
     }}
    >
     Create Your Pizza
    </motion.button>
   </Link>
  </div>
 );
};

export default Home;
