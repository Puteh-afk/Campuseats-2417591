import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useauth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function UserMenuList({ vendor, user }) {
  const { addToCart } = useCart()
  const [searchParams, setSearchParams] = useSearchParams()

  // Signed-in users persist under ce-category-<uid>; guests do not save
  const [savedCat, setSavedCat] = useLocalStorage(
    user ? `ce-category-${user.uid}` : 'ce-category-guest',
    'All'
  )
  const [guestCat, setGuestCat] = useState('All')

  const menu = vendor.menu || []
  const categories = ['All', ...new Set(menu.map((item) => item.category))]

  const preferredCat = user ? savedCat : guestCat
  const rawCat = searchParams.get('cat') || preferredCat
  const selectedCat = categories.includes(rawCat) ? rawCat : 'All'

  const visibleMenu =
    selectedCat === 'All'
      ? menu
      : menu.filter((item) => item.category === selectedCat)

  function handleSelectCategory(cat) {
    if (user) {
      setSavedCat(cat)
    } else {
      setGuestCat(cat)
    }

    if (cat === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ cat })
    }
  }

  return (
    <section>
      <h2>{vendor.name} — Menu</h2>
      {vendor.description && <p className="muted">{vendor.description}</p>}

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {categories.map((cat) => {
          const isActive = selectedCat === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelectCategory(cat)}
              className="btn"
              style={{
                width: 'auto',
                background: isActive ? '#0b6e4f' : '#e4e7eb',
                color: isActive ? '#fff' : '#111',
              }}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="menu-grid">
        {visibleMenu.map((item) => (
          <div key={item.id} className="card menu-item">
            <div>
              <h4>
                {item.name} {item.popular && <span className="badge">Popular</span>}
              </h4>
              <p className="muted">{item.category}</p>
              {item.description && (
                <p style={{ fontSize: '0.9rem', margin: '0.25rem 0' }}>
                  {item.description}
                </p>
              )}
              <p><strong>RM {item.price.toFixed(2)}</strong></p>
            </div>
            <button
              type="button"
              className="btn"
              disabled={!vendor.isOpen}
              onClick={() => addToCart(item)}
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

function MenuList({ vendor }) {
  const { user } = useAuth()
  return <UserMenuList key={user ? user.uid : 'guest'} vendor={vendor} user={user} />
}

export default MenuList