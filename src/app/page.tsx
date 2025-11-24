import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="card text-center shadow border-primary">
        <div className="card-header bg-primary text-white">
          <b>Warcraft III: Intelligent Hero Manager</b>
        </div>
        <div className="card-body p-5">
          <h1 className="display-4 text-primary">Azeroth Hero System</h1>
          <div className="alert alert-info d-inline-block mt-3">
            <p className="mb-0">Nama: <strong>Daniel</strong></p>
            <p className="mb-0">NIM: <strong>535240016</strong></p>
            <p className="mb-0">Topik: <strong>Warcraft 3 / Dota Intelligence Heroes</strong></p>
          </div>
          <hr className="my-4" />
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link href="/heroes" className="btn btn-primary btn-lg">Manage Heroes</Link>
            <Link href="/explore" className="btn btn-outline-dark btn-lg">Explore API</Link>
          </div>
        </div>
      </div>
    </div>
  );
}