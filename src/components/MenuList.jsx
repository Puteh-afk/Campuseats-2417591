import { useSearchParams } from 'react-router'
import { useCart } from '../hooks/useCart.js'

function MenuList({ vendor }) {
  const { addToCart } = useCart()
  const [searchParams, setSearchParams] = useSearchParams()

  const menu = vendor.menu || []
  const selectedCat = searchParams.get('cat') || 'All'

  // Extract unique categories from the vendor's menu
  const categories = ['All', ...new Set(menu.map((item) => item.category))]

  // Filter menu based on ?cat= in the URL
  const visibleMenu =
    selectedCat === 'All'
      ? menu
      : menu.filter((item) => item.category === selectedCat)

  function handleSelectCategory(cat) {
    if (cat === 'All') {
      setSearchParams({}) // clears ?cat= so URL is clean
    } else {
      setSearchParams({ cat }) // sets ?cat=Drinks, etc.
    }
  }

  return (
    <section>
      <h2>{vendor.name} — Menu</h2>

      {/* B4 Personal Feature (Digit 1): Category filter buttons synced with URL ?cat= */}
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
                background: isActive ? '#0b6e4f' : '#e4e7eb',
                color: isActive ? '#fff' : '#111'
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

export default MenuList