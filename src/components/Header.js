import React from "react";
import { motion } from "framer-motion";
import Img from "../images/eye.png";

const Header = () => {
 let svgVarients = {
  hidden: {
   rotate: -180,
  },
  visible: {
   rotate: 0,
   transition: {
    duration: 1,
    // originx: 0,
   },
  },
 };

 let pathVareients = {
  hidden: {
   opacity: 0,
   pathLength: 0,
  },
  visible: {
   opacity: 1,
   pathLength: 1,
   transition: {
    duration: 3,
    ease: "easeInOut",
   },
  },
 };
 return (
  <header>
   <div className="logo">
    <motion.svg
     drag
     dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
     dragElastic={2}
     className="pizza-svg"
     xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 100 100"
     variants={svgVarients}
     initial="hidden"
     animate="visible"
    >
     <motion.path
      variants={pathVareients}
      fill="none"
      d="M40 40 L80 40 C80 40 80 80 40 80 C40 80 0 80 0 40 C0 40 0 0 40 0Z"
     />
     <motion.path
      variants={pathVareients}
      fill="none"
      d="M50 30 L50 -10 C50 -10 90 -10 90 30 Z"
     />
    </motion.svg>

    {/* animation will work for svgs only properly*/}
    {/* <motion.figure
     variants={svgVarients}
     initial="hidden"
     animate="visible"
     style={{ border: "1px solid red", width: "20%" }}
    >
     <motion.img
      variants={pathVareients}
      src={Img}
      style={{ width: "100%" }}
      alt=""
     />
    </motion.figure> */}
   </div>
   <motion.div
    initial={{ y: "-50vh" }}
    animate={{ y: "-2vh" }}
    transition={{ delay: 0.2, duration: 0.2, type: "spring", stiffness: 150 }}
    className="title"
   >
    <motion.h1 drag>Pizza Joint</motion.h1>
   </motion.div>
  </header>
 );
};

export default Header;
