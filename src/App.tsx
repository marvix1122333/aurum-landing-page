import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { CollectionPage } from './pages/CollectionPage'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { OrderPage } from './pages/OrderPage'
import { WatchPage } from './pages/WatchPage'
import { WishlistPage } from './pages/WishlistPage'

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="collection" element={<CollectionPage />} />
            <Route path="watch/:slug" element={<WatchPage />} />
            <Route path="watch/:slug/order" element={<OrderPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </SmoothScroll>
    </BrowserRouter>
  )
}

export default App
