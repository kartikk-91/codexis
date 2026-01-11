import CreateProjectDialog from '../project/CreateProjectDialog'

const Greetings = () => {
  // bg-gradient-to-b from-[#0A0A12] via-[#08070E] to-[#05040A]
  return (
    <div className="bg-[#0A0D12] flex flex-col md:flex-row gap-6 justify-between mx-auto w-full max-w-[86rem] h-fit pt-22 py-12 text-white font-inter">
      <div className="w-full mx-auto">
        <h1 className="text-4xl font-semibold tracking-tight bg-gradient-to-r from-white to-[#535353] bg-clip-text text-transparent">
          Welcome back!
        </h1>
        <p className="mt-2 text-lg">
          Here&apos;s what&apos;s happening with your projects.
        </p>
      </div>
      <div>
        <CreateProjectDialog />
      </div>
    </div>
  )
}

export default Greetings
