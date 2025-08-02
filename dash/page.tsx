import  Addthread from '@/components/Addthread'
import Search from '@/components/Search'

export default function dash() {
  return (
    <div className="min-h-screen bg-[#333E36] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="scroll-m-20 text-center text-4xl font-mono tracking-tight text-balance">QwikThreads</h1>
        <p className="text-lg text-center text-[#D3C6AA] mb-12 mt-10">Search valuable threads </p>
        <div className="mb-12">
          <Search />
        </div>
        <div className="border-t border-[#D3C6AA] pt-8">
          <Addthread />
        </div>
      </div>
    </div>
  )
}
