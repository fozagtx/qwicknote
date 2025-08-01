import NoteForm from '@/components/NoteForm'
import SearchForm from '@/components/SearchForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2 text-center tex  t-gray-800">QwikNote</h1>
        <p className="text-lg text-center text-gray-600 mb-12">Search and add notes to our database</p>
        <div className="mb-12">
          <SearchForm />
        </div>
        <div className="border-t border-gray-200 pt-8">
          <NoteForm />
        </div>
      </div>
    </div>
  )
}
