// src/pages/public/books/show.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getBookById } from "../../../_services/books";

export default function BookShow() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookDetail = async () => {
      try {
        setLoading(true);
        // Memanggil fungsi di service yang sudah diperbaiki
        const data = await getBookById(id);
        
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          setError("Data buku tidak valid dari server.");
        } else {
          setBook(data);
          setError(null);
        }
      } catch (err) {
        console.error("Detail Fetch Error:", err);
        setError("Gagal memuat detail buku. Pastikan API backend menyala.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center p-20 font-bold animate-pulse text-indigo-600">
          Sedang menyiapkan detail buku...
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <div className="text-center text-red-500 font-bold px-4">{error}</div>
        <Link to="/books" className="text-indigo-600 hover:underline">
          &larr; Kembali ke Katalog
        </Link>
      </div>
    );
  }

  if (!book) return <div className="text-center p-20">Buku tidak ditemukan.</div>;

  return (
    <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
      <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
        
        {/* Breadcrumb Sederhana */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <Link to="/books" className="text-sm font-medium text-gray-500 hover:text-indigo-600">
            &larr; Kembali ke Katalog
          </Link>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16 items-start">
          
          {/* Kolom Kiri: Gambar dengan Trik Force Refresh Cache */}
          <div className="shrink-0 max-w-md lg:max-w-lg mx-auto w-full">
            <img 
              className="w-full rounded-lg shadow-2xl border border-gray-100 object-cover" 
              // PERBAIKAN UTAMA: Tambahkan Timestamp agar cache browser tidak nyangkut
              // Pastikan book.cover_photo berisi nama file yang benar (misal: eJu9uO... .jpg)
              src={book.cover_photo 
                ? `http://localhost:8000/storage/books/${book.cover_photo}?t=${new Date().getTime()}` 
                : "https://via.placeholder.com/600x800?text=No+Cover+File"} 
              alt={book.title || "Detail Buku"} 
              // Handler jika link storage patah/error 404
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/600x800?text=Image+Not+Found+in+Storage";
              }}
            />
          </div>

          {/* Kolom Kanan: Informasi Lengkap */}
          <div className="mt-6 sm:mt-8 lg:mt-0">
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl dark:text-white mb-4">
              {book.title || "Judul Buku"}
            </h1>
            
            <div className="mt-4 sm:items-center sm:gap-4 sm:flex border-b border-gray-100 pb-6 dark:border-gray-800">
              <p className="text-3xl font-black text-indigo-600 sm:text-4xl dark:text-indigo-400">
                Rp {Number(book.price || 0).toLocaleString("id-ID")}
              </p>
              
              <div className="flex items-center gap-2 mt-2 sm:mt-0 ml-0 sm:ml-4 border-l sm:pl-4 border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 22 20">
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-0.5">5.0 (345 Reviews)</p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row">
                <button className="flex-1 flex items-center justify-center py-4 px-10 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                  <svg className="w-5 h-5 me-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  Tambah ke Keranjang
                </button>
                
                <button className="flex items-center justify-center py-4 px-6 text-sm font-bold text-gray-900 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700">
                  Wishlist
                </button>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Sinopsis / Deskripsi</h3>
                <p className="leading-relaxed text-gray-600 dark:text-gray-400 text-justify">
                  {book.description || "Petualangan di dunia paralel yang penuh imajinasi."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}