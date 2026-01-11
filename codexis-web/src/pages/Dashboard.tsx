import Navbar from '../components/shared/Navbar';
import Greetings from '@/components/dashboard/Greetings';
import ProjectList from '@/components/dashboard/ProjectList';
import Community from '@/components/dashboard/Community';

const Dashboard = () => {
  return (
    <div className="bg-[#0A0D12] h-fit min-h-screen mb-12 xl:mb-0 flex flex-col items-center px-4 sm:px-6 lg:px-12">
      <Navbar />
      <Greetings />
      <div
        className="w-full bg-[#0A0D12] max-w-[86rem] flex flex-col xl:flex-row gap-8
                   xl:gap-4 text-white font-inter h-auto lg:h-[70vh] pb-12 xl:pb-0"
      >
        <div className="w-full xl:w-[60%] h-auto lg:h-full">
          <ProjectList />
        </div>
        <div className="w-full bg-[#0A0D12] xl:w-[40%] h-auto lg:h-full">
          <Community />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
