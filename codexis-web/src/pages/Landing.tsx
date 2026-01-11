import HeroSection from '@/components/landing/HeroSection'
import LandingNavbar from '@/components/landing/LandingNavbar'


const Landing = () => {
  return (
    <div className='bg-[#0A0D12] min-h-screen w-full'>
      <LandingNavbar/>
      <HeroSection/>
    </div>
  )
}

export default Landing
