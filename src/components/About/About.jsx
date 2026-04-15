import React from "react";
import BgPolygon from "../../assets/polygon.png";
import Vector from "../../assets/vector-wave.png";
import { FaUser } from "react-icons/fa";

const BgStyle = {
  backgroundImage: `url(${BgPolygon})`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "cover",
  width: "100%",
  height: "100%",
  position: "relative",
};

const About = ({HandlePopup}) => {
  return (
    <>
      <div style={BgStyle} className="py-14">
        <div
          className="container min-h-[500px] *:relative
        z-10"
        >
          <h1
          data-aos="fade"
            className="pt-20 tracking-wider
            text-4xl font-semibold text-white
             text-center"
          >
            About Us
          </h1>

          {/* card section */}
          <div 
          data-aos="fade"
          data-aos-delay="300"
          className="bg-white/80 p-10 my-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, vero
            omnis in modi sequi harum laudantium enim. Recusandae,
            exercitationem architecto voluptatem officiis est commodi nisi
            temporibus dolore? Nesciunt sunt perferendis voluptate asperiores
            quibusdam quia itaque natus, accusamus laboriosam ipsam placeat
            voluptates officia delectus obcaecati velit quam repellat alias est,
            atque doloremque? Repellendus at tempora architecto illo molestiae
            quisquam in eum consectetur, ex nostrum aut quod consequuntur dicta
            rerum quae quas quos quidem pariatur sapiente ab perferendis minima!
            Fugiat corporis saepe neque, perspiciatis necessitatibus repellendus
            unde beatae nisi quibusdam, vitae nam laborum voluptate laboriosam
            quidem, labore commodi cum maiores natus ab illo mollitia obcaecati
            assumenda in? Quidem quos vero necessitatibus possimus ipsam
            voluptates explicabo nam cum, nemo perspiciatis, quibusdam doloribus
            autem natus corporis nisi deleniti maiores voluptatem, qui aliquam
            quae molestias laboriosam dolorem. Pariatur dignissimos provident
            alias iure voluptatem ab earum?
            <div className="pt-10 flex justify-center">
                <button 
                onClick={HandlePopup}
                className="flex justify-center 
                                items-center gap-2 bg-primary text-xl 
                                h-[40px] text-white px-5 py-2 
                                hover:scale-105 duration-300">
                                <FaUser/>  
                                  My Account
                                </button>
            </div>
          </div>
        </div>
        {/* wave vector */}
        <div className="absolute top-0 right-0 w-full">
            <img src={Vector} alt="" className="absolute top-0 right-0
             w-full mx-auto" />
        </div>
      </div>
    </>
  );
};

export default About;
