import { useVendors } from '../hooks/useVendors.js'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function HomePage() {
  const { vendors, loading, error, reload } = useVendors()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <>
      <h2>Campus Vendors</h2>
      <section className="vendors-grid">
        {vendors.map((v) => (
          <VendorCard key={v.id} vendor={v} />
        ))}
      </section>
    </>
  )
}

export default HomePage