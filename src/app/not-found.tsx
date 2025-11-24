import Link from 'next/link'
export default function NotFound() {
  return (
    <div className="container text-center mt-5">
      <h1 className="text-danger">404 - Fog of War</h1>
      <Link href="/" className="btn btn-primary">Return to Base</Link>
    </div>
  )
}