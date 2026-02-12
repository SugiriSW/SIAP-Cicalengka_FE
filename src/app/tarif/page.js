'use client'

import { useState, useEffect } from 'react'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import Link from 'next/link'

export default function TarifPage() {
  const [mounted, setMounted] = useState(false)
  const [activeCategory, setActiveCategory] = useState('rawat-jalan')

  useEffect(() => {
    setMounted(true)
  }, [])

  const categories = [
    { id: 'rawat-jalan', name: 'Rawat Jalan', icon: 'bi-person' },
    { id: 'ugd', name: 'Gawat Darurat', icon: 'bi-ambulance' },
    { id: 'rawat-inap', name: 'Rawat Inap', icon: 'bi-hospital' },
    { id: 'tindakan-umum', name: 'Tindakan Medik Umum', icon: 'bi-bandaid' },
    { id: 'tindakan-gigi', name: 'Tindakan Medik Gigi', icon: 'bi-droplet' },
    { id: 'kia-kb', name: 'KIA, KB, PONED', icon: 'bi-heart' },
    { id: 'lain-lain', name: 'Lain-lain', icon: 'bi-three-dots' }
  ]

  const tarifData = {
    'rawat-jalan': [
      { layanan: 'Pemeriksaan umum/gigi/KIA, KB (administrasi + konsultasi + pengobatan)', tarif: 'Rp7.000' },
      { layanan: 'Administrasi pasien baru', tarif: 'Rp5.000' }
    ],
    'ugd': [
      { layanan: 'Pemeriksaan kesehatan umum (administrasi + konsultasi + pengobatan)', tarif: 'Rp20.000' },
      { layanan: 'Observasi 6 jam', tarif: 'Rp65.000' }
    ],
    'rawat-inap': [
      { layanan: 'Biaya rawat inap/paket/hari (tidak termasuk tindakan dan laboratorium)', tarif: 'Rp200.000' },
      { layanan: 'Observasi 6 jam', tarif: 'Rp65.000' }
    ],
    'tindakan-umum': [
      { layanan: 'Jahitan pertama (1–3 jahitan)', tarif: 'Rp50.000' },
      { layanan: 'Jahitan berikutnya per 1 jahitan', tarif: 'Rp10.000' },
      { layanan: 'Buka jahitan (1–5 jahitan)', tarif: 'Rp25.000' },
      { layanan: 'Jahitan berikutnya per 1 jahitan (buka)', tarif: 'Rp5.000' },
      { layanan: 'Eksplorasi benda asing', tarif: 'Rp35.000' },
      { layanan: 'Ekstraksi/irigasi serumen', tarif: 'Rp25.000' },
      { layanan: 'Ekstirpasi tumor/klavus < 3 cm', tarif: 'Rp50.000' },
      { layanan: 'Ekstirpasi tumor/klavus > 3 cm', tarif: 'Rp100.000' },
      { layanan: 'Insisi abses', tarif: 'Rp30.000' },
      { layanan: 'Perawatan luka debridemen ringan', tarif: 'Rp30.000' },
      { layanan: 'Perawatan luka debridemen berat', tarif: 'Rp85.000' },
      { layanan: 'Perawatan luka debridemen komplikasi', tarif: 'Rp100.000' },
      { layanan: 'Perawatan luka tertutup ringan', tarif: 'Rp25.000' },
      { layanan: 'Perawatan luka bakar grade 1', tarif: 'Rp50.000' },
      { layanan: 'Perawatan luka bakar grade 2', tarif: 'Rp80.000' },
      { layanan: 'Penanganan fraktur tertutup tungkai atas', tarif: 'Rp30.000' },
      { layanan: 'Penanganan fraktur tertutup tungkai bawah', tarif: 'Rp50.000' },
      { layanan: 'Pemasangan bidai ekstremitas atas/lokasi bawah', tarif: 'Rp30.000' },
      { layanan: 'Pemasangan bidai ekstremitas bawah/lokasi', tarif: 'Rp45.000' },
      { layanan: 'Pemasangan infus bayi', tarif: 'Rp60.000' },
      { layanan: 'Pemasangan infus dewasa', tarif: 'Rp45.000' },
      { layanan: 'Pemasangan/pembongkaran foley kateter', tarif: 'Rp45.000' },
      { layanan: 'Penggunaan nebulizer 20 menit – 60 menit', tarif: 'Rp45.000' },
      { layanan: 'Sirkumsisi anak', tarif: 'Rp250.000' },
      { layanan: 'Tindik daun telinga bayi/anak', tarif: 'Rp20.000' },
      { layanan: 'Tindik daun telinga dewasa', tarif: 'Rp35.000' },
      { layanan: 'Irigasi bola mata', tarif: 'Rp15.000' },
      { layanan: 'Erosi poliaris uteri', tarif: 'Rp15.000' },
      { layanan: 'Lavement pengobatan', tarif: 'Rp30.000' },
      { layanan: 'Suntikan', tarif: 'Rp10.000' },
      { layanan: 'Pemakaian oksigen per jam', tarif: 'Rp20.000' }
    ],
    'tindakan-gigi': [
      { sub: 'Cabut gigi' },
      { layanan: 'Gigi sulung dengan clor ethyl', tarif: 'Rp20.000', indent: true },
      { layanan: 'Gigi sulung dengan anestesi', tarif: 'Rp30.000', indent: true },
      { layanan: 'Gigi tetap', tarif: 'Rp70.000', indent: true },
      { layanan: 'Gigi tetap dengan penyulit', tarif: 'Rp90.000', indent: true },
      { layanan: 'Geraham terakhir (normal)', tarif: 'Rp100.000', indent: true },
      { sub: 'Tambatan gigi' },
      { layanan: 'Tumpatan glass ionomer pada tetap', tarif: 'Rp70.000', indent: true },
      { layanan: 'Tumpatan glass ionomer pada gigi sulung/susu', tarif: 'Rp50.000', indent: true },
      { layanan: 'Tumpatan dengan komposit sinar', tarif: 'Rp100.000', indent: true },
      { layanan: 'Pembongkaran tumpatan', tarif: 'Rp50.000', indent: true },
      { layanan: 'Tambalan sementara', tarif: 'Rp20.000', indent: true },
      { sub: 'Perawatan' },
      { layanan: 'Pengobatan pulpa dan jaringan periapikal', tarif: 'Rp30.000', indent: true },
      { layanan: 'Pembersihan karang gigi/scalling setiap regio', tarif: 'Rp50.000', indent: true },
      { layanan: 'Pengobatan gusi/periodontal', tarif: 'Rp40.000', indent: true },
      { layanan: 'Perawatan gangren', tarif: 'Rp30.000', indent: true }
    ],
    'kia-kb': [
      { layanan: 'IVA test', tarif: 'Rp25.000' },
      { layanan: 'Control IUD', tarif: 'Rp20.000' },
      { layanan: 'Pasang/lepas IUD (belum termasuk IUD)', tarif: 'Rp25.000' },
      { sub: 'Persalinan' },
      { layanan: 'Tanpa penyulit', tarif: 'Rp50.000', indent: true },
      { layanan: 'Dengan penyulit', tarif: 'Rp75.000', indent: true },
      { layanan: 'Persalinan normal bidan', tarif: 'Rp700.000', indent: true },
      { layanan: 'Persalinan normal dokter', tarif: 'Rp800.000', indent: true },
      { layanan: 'Persalinan dengan penyulit', tarif: 'Rp950.000', indent: true },
      { layanan: 'Tindakan pre rujukan', tarif: 'Rp125.000' },
      { layanan: 'Suntik kb 1 bulan', tarif: 'Rp25.000' },
      { layanan: 'Suntik kb 3 bulan', tarif: 'Rp15.000' },
      { layanan: 'Tindakan manual plasenta', tarif: 'Rp250.000' },
      { layanan: 'Doppler', tarif: 'Rp10.000' },
      { layanan: 'Suction', tarif: 'Rp25.000' }
    ],
    'lain-lain': [
      { layanan: 'Visum', tarif: 'Rp25.000' },
      { layanan: 'KIR', tarif: 'Rp10.000' },
      { layanan: 'Tes buta warna', tarif: 'Rp5.000' },
      { layanan: 'Pemeriksaan calon pengantin', tarif: 'Rp50.000' },
      { layanan: 'Pemeriksaan calon haji', tarif: 'Rp50.000' },
      { sub: 'Jasa ambulan (sopir + bidan/perawat)' },
      { layanan: 'Wilayah Kab. Bandung', tarif: 'Rp200.000', indent: true },
      { layanan: 'Luar wilayah Kab. Bandung', tarif: 'Rp375.000', indent: true },
      { sub: 'Transportasi jenazah' },
      { layanan: 'Dalam wilayah Kab. Bandung', tarif: 'Rp250.000', indent: true },
      { layanan: 'Bandung Raya', tarif: 'Rp450.000', indent: true },
      { layanan: 'Luar Bandung Raya', tarif: 'Rp700.000', indent: true }
    ]
  }

  // Prevent hydration mismatch - jangan render sampai mounted
  if (!mounted) {
    return null
  }

  return (
    <>
      <Header />

      <main className="py-5 bg-light min-vh-100">
        <div className="container">
          {/* Header */}
          <div className="row mb-5">
            <div className="col-12 text-center">
              <div className="d-inline-block bg-success bg-opacity-10 px-4 py-2 rounded-pill mb-3" suppressHydrationWarning>
                <span className="text-success fw-semibold">
                  <i className="bi bi-tag me-2"></i>
                  TARIF LAYANAN KESEHATAN
                </span>
              </div>
              <h1 className="display-6 fw-bold text-dark mb-3" suppressHydrationWarning>
                Puskesmas Cicalengka
              </h1>
              <p className="text-muted" suppressHydrationWarning>
                Tarif layanan berlaku mulai 1 Januari 2026
              </p>
            </div>
          </div>

          {/* Category Tabs - pake suppressHydrationWarning */}
          <div className="category-tabs mb-5" suppressHydrationWarning>
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  suppressHydrationWarning
                >
                  <i className={`bi ${cat.icon} me-2`}></i>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tarif Cards */}
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="tarif-card" suppressHydrationWarning>
                <div className="tarif-header" suppressHydrationWarning>
                  <div className="d-flex align-items-center">
                    <div className="header-icon" suppressHydrationWarning>
                      <i className={`bi ${categories.find(c => c.id === activeCategory)?.icon}`}></i>
                    </div>
                    <div>
                      <h4 className="mb-1 fw-bold" suppressHydrationWarning>
                        {categories.find(c => c.id === activeCategory)?.name}
                      </h4>
                      <p className="mb-0 small opacity-75" suppressHydrationWarning>
                        Daftar tarif layanan {categories.find(c => c.id === activeCategory)?.name.toLowerCase()}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="tarif-body" suppressHydrationWarning>
                  {tarifData[activeCategory]?.map((item, index) => {
                    if (item.sub) {
                      return (
                        <div key={index} className="sub-category" suppressHydrationWarning>
                          <h6 className="fw-bold mb-3" suppressHydrationWarning>
                            <i className="bi bi-dot me-2 text-success"></i>
                            {item.sub}
                          </h6>
                        </div>
                      )
                    }
                    return (
                      <div 
                        key={index} 
                        className={`tarif-item ${item.indent ? 'indent' : ''}`}
                        suppressHydrationWarning
                      >
                        <span className="layanan" suppressHydrationWarning>{item.layanan}</span>
                        <span className="tarif" suppressHydrationWarning>{item.tarif}</span>
                      </div>
                    )
                  })}
                </div>
                
                <div className="tarif-footer" suppressHydrationWarning>
                  <small className="text-muted" suppressHydrationWarning>
                    <i className="bi bi-info-circle me-1"></i>
                    Tarif belum termasuk tindakan dan laboratorium (kecuali yang tercantum)
                  </small>
                </div>
              </div>
            </div>
          </div>

          {/* Info Tambahan */}
          <div className="row mt-5 justify-content-center">
            <div className="col-lg-10">
              <div className="info-card" suppressHydrationWarning>
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="d-flex align-items-start" suppressHydrationWarning>
                      <div className="info-icon" suppressHydrationWarning>
                        <i className="bi bi-clock-history"></i>
                      </div>
                      <div className="ms-3" suppressHydrationWarning>
                        <h6 className="fw-bold mb-2" suppressHydrationWarning>Jam Layanan</h6>
                        <p className="mb-1 small" suppressHydrationWarning>Poli Umum & Gigi: 08.00 - 14.00 WIB</p>
                        <p className="mb-1 small" suppressHydrationWarning>UGD: 24 Jam</p>
                        <p className="mb-0 small" suppressHydrationWarning>Pendaftaran: 07.30 - 13.00 WIB</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start" suppressHydrationWarning>
                      <div className="info-icon" suppressHydrationWarning>
                        <i className="bi bi-telephone"></i>
                      </div>
                      <div className="ms-3" suppressHydrationWarning>
                        <h6 className="fw-bold mb-2" suppressHydrationWarning>Informasi & Pendaftaran</h6>
                        <p className="mb-1 small" suppressHydrationWarning>Telp: (022) 1234-5678</p>
                        <p className="mb-1 small" suppressHydrationWarning>WA: 0812-3456-7890</p>
                        <p className="mb-0 small" suppressHydrationWarning>Email: pkm.cicalengka@bandungkab.go.id</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .category-tabs {
          position: sticky;
          top: 20px;
          z-index: 10;
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(10px);
          padding: 15px;
          border-radius: 50px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.03);
        }

        .category-btn {
          padding: 10px 24px;
          border: 1px solid #dee2e6;
          background: white;
          border-radius: 30px;
          color: #495057;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
        }

        .category-btn:hover {
          background: #f8f9fa;
          border-color: #198754;
          color: #198754;
        }

        .category-btn.active {
          background: #198754;
          border-color: #198754;
          color: white;
        }

        .tarif-card {
          background: white;
          border-radius: 24px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.05);
        }

        .tarif-header {
          background: linear-gradient(145deg, #198754, #146c43);
          color: white;
          padding: 24px 30px;
        }

        .header-icon {
          width: 50px;
          height: 50px;
          background: rgba(255,255,255,0.2);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 16px;
          font-size: 1.5rem;
        }

        .tarif-body {
          padding: 24px 30px;
        }

        .tarif-item {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          padding: 12px 0;
          border-bottom: 1px solid #e9ecef;
          transition: background 0.2s ease;
        }

        .tarif-item:hover {
          background: rgba(25, 135, 84, 0.02);
        }

        .tarif-item.indent {
          margin-left: 24px;
        }

        .layanan {
          color: #2c3e50;
          font-size: 0.95rem;
          padding-right: 20px;
          flex: 1;
        }

        .tarif {
          font-weight: 600;
          color: #198754;
          white-space: nowrap;
          font-size: 1rem;
          background: rgba(25, 135, 84, 0.1);
          padding: 4px 12px;
          border-radius: 30px;
        }

        .sub-category {
          margin-top: 24px;
          margin-bottom: 16px;
        }

        .sub-category:first-of-type {
          margin-top: 0;
        }

        .sub-category h6 {
          color: #2c3e50;
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid #198754;
          padding-bottom: 8px;
          display: inline-block;
        }

        .tarif-footer {
          background: #f8f9fa;
          padding: 16px 30px;
          border-top: 1px solid #e9ecef;
          color: #6c757d;
          font-size: 0.85rem;
        }

        .info-card {
          background: white;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.03);
          border: 1px solid rgba(0,0,0,0.05);
        }

        .info-icon {
          width: 48px;
          height: 48px;
          background: rgba(25, 135, 84, 0.1);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #198754;
          font-size: 1.2rem;
        }

        @media (max-width: 768px) {
          .category-tabs {
            border-radius: 20px;
            padding: 15px;
            top: 10px;
          }
          
          .category-btn {
            padding: 8px 18px;
            font-size: 0.8rem;
          }
          
          .tarif-header {
            padding: 20px;
          }
          
          .tarif-body {
            padding: 20px;
          }
          
          .tarif-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
          
          .layanan {
            padding-right: 0;
          }
          
          .tarif {
            align-self: flex-start;
          }
          
          .tarif-item.indent {
            margin-left: 16px;
          }
        }

        @media print {
          .category-tabs {
            display: none;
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