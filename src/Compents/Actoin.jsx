import { motion } from "framer-motion";
import image from "../Image/image-rigthsvg.svg";

import checked from "../Image/checked.png";

export default function Actions() {
  return (
    <section>
      <div className="container">
        <div className="grid sm:grid-cols-1 md:grid-cols-2 items-center overflow-hidden">
          <motion.div initial={{opacity:0,x:-100}} whileInView={{opacity:1,x:0}} transition={{ease:'easeOut',duration:1}} viewport={{once:true,amount:0.3}}>
            <img src={image} alt="" className="w-[550px] z-20" />
          </motion.div>
          <div>
            <motion.div
              className="flex flex-col items-end"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              viewport={{ once: true ,amount:0.3}}
            >
              <div className="flex flex-col ">
                <p className="text-[#3fac8f] uppercase">Ali Ibrahim Rigb</p>
                <h2 className="font-libertinus font-bold">BeneFits</h2>
                <p className="opacity-50">
                  generated Lorem Ipsum is therefore always free from
                  repetition, injected humour, or non-characteristic words etc.
                </p>
              </div>

              <div className="bg-transparent w-[500px]  text-white ml-4">
                <ul className="w-full h-full text-black grid grid-cols-[200px_200px] justify-start content-start gap-x-10 gap-y-5 ">
                  <div className="flex flex-row items-center gap-2">
                    <img src={checked} alt="" className="w-[32px] h-[32px]" />
                    <h6>There are many variations of passages</h6>
                  </div>
                  <div className="flex flex-row items-center gap-2">
                    <img src={checked} alt="" className="w-[32px] h-[32px]" />
                    <h6>There are many variations of passages</h6>
                  </div>
                  <div className="flex flex-row items-center gap-2">
                    <img src={checked} alt="" className="w-[32px] h-[32px]" />
                    <h6>There are many variations of passages</h6>
                  </div>
                  <div className="flex flex-row items-center gap-2">
                    <img src={checked} alt="" className="w-[32px] h-[32px]" />
                    <h6>There are many variations of passages</h6>
                  </div>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
