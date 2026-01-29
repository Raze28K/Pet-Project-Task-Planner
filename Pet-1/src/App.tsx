
import './App.css'
import Header from './components/Header'

function App() {

  return (
    <>
      <div className='fixed inset-0 h-screen w-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500'>
          <h1 className='text-5xl ml-180  text-white mt-15  '>Планировщик задач!</h1>
          <Header/>
      </div>
    </>
  )
}

export default App
