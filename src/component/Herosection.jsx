
import React, {usestate} from "react"
import modelImg from "../assets/img.jpg"; 
import cvFile from "../assets/my-cv.pdf"; 

const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-teal-300 to-indigo-300">
        <div className="bg-black p-12 rounded-xl max-w-5xl w-full shadow-lg flex flex-col md:flex-row items-center gap-10">

        
        <div className="flex-shrink-0">
          <img 
            src={modelImg}
            alt="Profile" 
            className="w-64 h-80 object-cover rounded-xl shadow-md" 
          />
        </div>

        
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-blue-500">Liapeng Mokobocho</h2>
          <p className="italic text-blue-300 mb-3">
            Aspiring Model | Creative | Professional
          </p>

          <div className="mt-3 leading-relaxed text-blue-400 space-y-1">
            <p><span className="font-bold text-blue-500">Height:</span> 158 cm</p>
            <p><span className="font-bold text-blue-500">Weight:</span> 60 kg</p>
            <p><span className="font-bold text-blue-500">Age:</span> 20 years</p>
            <p><span className="font-bold text-blue-500">Location:</span> Maseru, Lesotho</p>
            <p><span className="font-bold text-blue-500">Email:</span> mokobocholiapeng16@gmail.com</p>
            <p><span className="font-bold text-blue-500">Phone:</span> +266 62279628</p>
          </div>

          <p className="mt-5 text-sm text-blue-300">
            Passionate about fashion and photography, I’m an ambitious model with 
            experience in print, runway, and commercial shoots. Open to new 
            opportunities and collaborations.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row justify-start gap-3">
            <a 
              href={cvFile} 
              className="px-4 py-2 rounded-lg font-bold text-center bg-green-500 text-white hover:bg-green-600 hover:scale-105 transform transition duration-300 ease-in-out"
              download
            >
              Download CV
            </a>
            <a 
              href="mailto:mokobocholiapeng16@gmail.com" 
              className="px-4 py-2 rounded-lg font-bold text-center bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 transform transition duration-300 ease-in-out"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

