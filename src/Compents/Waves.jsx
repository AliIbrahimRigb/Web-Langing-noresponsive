import wavesLeft from "../Image/Wavee.jpeg";
import Image from "../Image/image-rigthsvg.svg";

import WaveRigth from "../Image/Wave_Rigth.svg";

export default function Waves() {
  return (
    <section className="">
      <div className="container">
        <div className="absolute top-0 left-0 w-[200px] -z-20">
          <img src={wavesLeft} alt="" />
        </div>
        <div>
            <img src={Image} className="absolute top-16 right-0 w-[450px]" alt="" />
        </div>
        
      </div>
    </section>
  );
}
