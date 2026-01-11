
const GetStarted = () => {
  return (
    <button className="relative cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0e0e12] text-white font-medium overflow-hidden group">

      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-cyan-500 to-cyan-500 blur-md opacity-75"></span>

      <span className="absolute inset-[2px] rounded-lg bg-[#0e0e12]"></span>


      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-in-out"></span>

   
      <span className="relative z-10">Get Started</span>

  
      <span className="relative z-10">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
        >
          <g id="download">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M3.33865 11.8799C3.73629 11.8799 4.05865 12.2022 4.05865 12.5999V14.0399C4.05865 14.2308 4.1345 14.4139 4.26955 14.549C4.40456 14.684 4.58769 14.7599 4.77865 14.7599H13.4186C13.6096 14.7599 13.7927 14.6841 13.9277 14.549C14.0628 14.4139 14.1386 14.2308 14.1386 14.0399V12.5999C14.1386 12.2022 14.461 11.8799 14.8586 11.8799C15.2563 11.8799 15.5786 12.2022 15.5786 12.5999V14.0399C15.5786 14.6127 15.3511 15.1621 14.946 15.5672C14.5409 15.9723 13.9915 16.1999 13.4186 16.1999H4.77865C4.2058 16.1999 3.65637 15.9724 3.25129 15.5672C2.84623 15.1621 2.61865 14.6127 2.61865 14.0399V12.5999C2.61865 12.2022 2.941 11.8799 3.33865 11.8799Z"
              fill="white"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.98969 7.77094C5.27087 7.48976 5.72675 7.48976 6.00793 7.77094L9.09879 10.8618L12.1897 7.77094C12.4708 7.48976 12.9267 7.48976 13.2079 7.77094C13.4891 8.0521 13.4891 8.50801 13.2079 8.78917L9.60791 12.3892C9.32675 12.6703 8.87084 12.6703 8.58968 12.3892L4.98969 8.78917C4.70851 8.50801 4.70851 8.0521 4.98969 7.77094Z"
              fill="white"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.09891 2.52002C9.49656 2.52002 9.81891 2.84238 9.81891 3.24002V11.88C9.81891 12.2777 9.49656 12.6 9.09891 12.6C8.70125 12.6 8.37891 12.2777 8.37891 11.88V3.24002C8.37891 2.84238 8.70125 2.52002 9.09891 2.52002Z"
              fill="white"
            />
          </g>
        </svg>
      </span>
    </button>
  );
};

export default GetStarted;
