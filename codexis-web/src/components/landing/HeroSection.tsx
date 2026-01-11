
import GetStarted from './GetStarted';
import { SquarePlay } from 'lucide-react';
import { CTABadge } from './CTABadge';

const HeroSection = () => {
  return (
    <div className='w-full h-[200vh] flex flex-col items-center pt-16 bg-[url("/landing/hero-bg.png")] bg-cover bg-center bg-no-repeat gap-16 px-4 md:px-8 lg:px-16 xl:px-24 2xl:px-32'>
      <div className="flex flex-col gap-6 pt-24">
        <CTABadge />
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-semibold text-center bg-gradient-to-r from-white from-[17.81%] to-[#535353] to-[131.33%] bg-clip-text text-transparent leading-tight">
          Code Together, Learn Faster
          <br /> with Codexis Editor
        </h1>
        <p className="text-sm sm:text-[16px] text-[#A4A7AE] text-center max-w-xl mx-auto">
          An interactive playground for practicing coding,
collaborating <br /> in real time with others,
and sharing code snippets effortlessly.
        </p>
        <div className="w-full flex justify-center gap-6">
          <GetStarted />
          <button className="flex gap-2 items-center rounded-lg font-medium">
            Watch Demo <SquarePlay className="size-4" />
          </button>
        </div>
      </div>
      <div>
        <div className="relative w-full flex justify-center">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-transparent via-cyan-500 to-cyan-400 blur-xl opacity-70"></div>
          <div className="relative w-full flex justify-center rounded-3xl overflow-hidden">
            <img
              src="/landing/hero-image.png"
              alt="Codexis collaborative cloud code editor interface"
              className="w-[95%] max-w-6xl rounded-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
