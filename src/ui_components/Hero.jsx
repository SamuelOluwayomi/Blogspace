import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import pic from "../images/pic.jpg"
import { BsTwitterX } from "react-icons/bs";

const Hero = () => {
  return (
    <div className="padding-x py-9 max-container flex flex-col items-center justify-center gap-4 bg-[#F6F6F7] dark:bg-[#242535] rounded-md">
    <div className="flex gap-4">
        <div className="w-[70px] h-[70px] rounded-full overflow-hidden">
            <img
                src={pic}
                className="w-[70px] h-[70px] rounded-full object-cover"
            />
        </div>

        <span>
          <p className="text-[18px] text-[#181A2A] dark:text-white">
            Sammy Collins
          </p>
          <p className="text-[14px] text-[#696A75] font-thin dark:text-[#BABABF]">
            Collaborator & Editor
          </p>
        </span>
    </div>

    <p className="text-[#3B3C4A] text-[16px] max-md:leading-[2rem] lg:leading-normal lg:mx-[200px] text-center dark:text-[#BABABF]">
        I am a passionate fullstack web developer with expertise in building scalable and user-friendly applications. With a strong foundation in both frontend and backend technologies, I enjoy solving complex problems and delivering high-quality solutions. Dedicated to continuous learning, collaboration, and staying updated with the latest industry trends, I strive to create impactful digital experiences for users and businesses alike.
    </p>

    <div className="flex gap-4 justify-center items-center text-white text-xl">
        <div className="w-[40px] h-[40px] rounded-lg bg-[#696A75] flex justify-center items-center">
            <FaInstagram />
        </div>
        <div className="w-[40px] h-[40px] rounded-lg bg-[#696A75] flex justify-center items-center">
            <FaFacebookF />
        </div>
        <div className="w-[40px] h-[40px] rounded-lg bg-[#696A75] flex justify-center items-center">
            <BsTwitterX />
        </div>
        <div className="w-[40px] h-[40px] rounded-lg bg-[#696A75] flex justify-center items-center">
            <FaYoutube />
        </div>
    </div>
    </div>
  )
};

export default Hero