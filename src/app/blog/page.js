'use client'

import { useEffect, useState } from 'react'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'

export default function GaleryPage() {
  const [mounted, setMounted] = useState(false)
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [selectedData, setSelectedData] = useState(null)

  useEffect(() => {
    setMounted(true)

    fetch('http://localhost:5001/api/galeri')
      .then(res => res.json())
      .then(res => setData(Array.isArray(res) ? res : []))
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }, [])

  if (!mounted) return null

  const openModal = (item) => {
    setSelectedData(item)
    setShowModal(true)
  }

  return (
    <>
      <Header />

      <main className="py-5 bg-light min-vh-100">
        <div className="container">
          {/* Header Galeri */}
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold text-success mb-3">
              Blog Kegiatan
            </h2>
            <p className="text-muted">
              Dokumentasi kegiatan Puskesmas Cicai
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Memuat galeri...</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && data.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-images display-1 text-muted opacity-50"></i>
              <p className="text-muted mt-3 fs-5">
                Belum ada foto kegiatan
              </p>
            </div>
          )}

          {/* Gallery Grid */}
          <div className="row g-4">
            {data.map((item, index) => (
              <div key={item.id || index} className="col-lg-4 col-md-6">
                <div 
                  className="gallery-card" 
                  onClick={() => openModal(item)}
                >
                  <div className="gallery-img">
                    {item.img_base64 ? (
                      <img
                        src={`data:image/jpeg;base64,${item.img_base64}`}
                        alt={item.judul_laporan || 'Dokumentasi kegiatan'}
                        loading="lazy"
                      />
                    ) : (
                      <div className="no-image">
                        <i className="bi bi-image"></i>
                      </div>
                    )}
                  </div>
                  <div className="gallery-caption">
                    <h6 className="mb-1">{item.judul_laporan || 'Kegiatan Puskesmas'}</h6>
                    <small className="text-muted">
                      <i className="bi bi-calendar3 me-1"></i>
                      {item.tanggal 
                        ? new Date(item.tanggal).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })
                        : 'Tanggal tidak tersedia'
                      }
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* MODAL DETAIL */}
      {showModal && selectedData && (
        <>
          <div className="modal-backdrop show"></div>
          <div className="modal show d-block">
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content border-0 shadow">
                <div className="modal-header bg-success text-white border-0">
                  <h5 className="modal-title">
                    <i className="bi bi-file-text me-2"></i>
                    Detail Kegiatan
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => setShowModal(false)}
                  />
                </div>
                <div className="modal-body p-4">
                  {/* Foto */}
                  <div className="text-center mb-4">
                    {selectedData.img_base64 ? (
                      <img
                        src={`data:image/jpeg;base64,${selectedData.img_base64}`}
                        className="img-fluid rounded-3"
                        alt={selectedData.judul_laporan}
                        style={{ maxHeight: '400px', objectFit: 'contain' }}
                      />
                    ) : (
                      <div className="no-image-modal py-5">
                        <i className="bi bi-image display-3 text-muted"></i>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="px-2">
                    <h4 className="fw-bold text-success mb-3">
                      {selectedData.judul_laporan || 'Kegiatan Puskesmas'}
                    </h4>
                    
                    <div className="d-flex align-items-center text-muted mb-3">
                      <i className="bi bi-calendar3 me-2"></i>
                      <span>
                        {selectedData.tanggal 
                          ? new Date(selectedData.tanggal).toLocaleDateString('id-ID', {
                              weekday: 'long',
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })
                          : 'Tanggal tidak tersedia'
                        }
                      </span>
                    </div>

                    <hr className="my-4" />

                    <div>
                      <h6 className="fw-bold mb-3">Deskripsi Kegiatan</h6>
                      <p className="text-muted mb-0" style={{ whiteSpace: 'pre-line', lineHeight: 1.8 }}>
                        {selectedData.detail_kegiatan || 'Tidak ada deskripsi kegiatan.'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0 bg-light">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={() => setShowModal(false)}
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <Footer />

      {/* CSS */}
      <style jsx>{`
        .gallery-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
          cursor: pointer;
          height: 100%;
          border: 1px solid rgba(0,0,0,0.05);
        }

        .gallery-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(25, 135, 84, 0.1);
        }

        .gallery-img {
          width: 100%;
          aspect-ratio: 4/3;
          overflow: hidden;
          background: #f8f9fa;
        }

        .gallery-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .gallery-card:hover .gallery-img img {
          transform: scale(1.1);
        }

        .gallery-caption {
          padding: 16px;
          background: white;
        }

        .gallery-caption h6 {
          font-size: 1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 6px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .no-image {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #e9ecef;
          color: #adb5bd;
          font-size: 2rem;
        }

        .no-image-modal {
          background: #f8f9fa;
          border-radius: 8px;
          color: #adb5bd;
        }

        .modal-backdrop {
          opacity: 0.7;
        }

        .modal {
          background: rgba(0,0,0,0.5);
        }

        .modal-content {
          border-radius: 20px;
        }

        .modal-header {
          border-radius: 20px 20px 0 0;
          padding: 16px 24px;
        }

        .modal-body {
          padding: 24px;
        }

        @media (max-width: 768px) {
          .gallery-caption h6 {
            font-size: 0.95rem;
          }
          
          .modal-dialog {
            margin: 10px;
          }
        }
      `}</style>

      {/* Bootstrap Icons */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      />
    </>
  )
}