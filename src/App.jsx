import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import ReactQuery from './pages/ReactQuery.jsx'
import RtkQuery from './pages/RtkQuery.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { store } from './utils/redux-store/index.js'

const queryClient = new QueryClient();

function App() {

  return (
    <div className='bg-black h-screen'>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/react-query' element={
            <QueryClientProvider client={queryClient}>
              <ReactQuery />
            </QueryClientProvider>} />
          <Route path='/rtk-query' element={
            <Provider store={store}><RtkQuery /></Provider>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
