'use client'

import { useEffect, useState } from 'react'
import jsPDF from 'jspdf'

export default function LaporanPage() {
  const [laporan, setLaporan] = useState([])
  const [kegiatanList, setKegiatanList] = useState([])
  const [selectedKegiatan, setSelectedKegiatan] = useState(null)
  const [previewImg, setPreviewImg] = useState(null)

  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    kegiatan_id: '',
    judul_laporan: '',
    detail_kegiatan: '',
    img: null
  })

  // ================= FETCH DATA =================
  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token')

      const [lapRes, kegRes] = await Promise.all([
        fetch('http://localhost:5001/api/admin/laporan', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch('http://localhost:5001/api/admin/kegiatan', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ])

      const lapData = await lapRes.json()
      const kegData = await kegRes.json()

      setLaporan(Array.isArray(lapData) ? lapData : [])
      setKegiatanList(Array.isArray(kegData) ? kegData : [])
    } catch (err) {
      alert('Gagal mengambil data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // ================= FILTER KEGIATAN =================
  const kegiatanTanpaLaporan = isEdit
    ? kegiatanList
    : kegiatanList.filter(
        k => !laporan.some(l => l.kegiatan.id === k.id)
      )

  // ================= OPEN EDIT =================
  const openEdit = (item) => {
    setIsEdit(true)
    setEditId(item.laporan_id)
    setShowModal(true)

    setSelectedKegiatan({
      id: item.kegiatan.id,
      judul: item.kegiatan.judul,
      tanggal: item.kegiatan.tanggal,
      jam_mulai: item.kegiatan.jam_mulai,
      jam_selesai: item.kegiatan.jam_selesai
    })

    setFormData({
      kegiatan_id: item.kegiatan.id,
      judul_laporan: item.judul_laporan,
      detail_kegiatan: item.detail_kegiatan,
      img: null
    })

    setPreviewImg(
      item.img ? `data:image/jpeg;base64,${item.img}` : null
    )
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
  e.preventDefault()
  const token = localStorage.getItem('token')

  // Validasi
  if (!formData.kegiatan_id) {
    alert('Pilih kegiatan terlebih dahulu!')
    return
  }

  if (!formData.judul_laporan.trim()) {
    alert('Judul laporan wajib diisi!')
    return
  }

  if (!formData.detail_kegiatan.trim()) {
    alert('Detail kegiatan wajib diisi!')
    return
  }

  // Validasi panjang (sesuai database)
  if (formData.judul_laporan.length > 60) {
    alert('Judul laporan maksimal 60 karakter!')
    return
  }

  if (formData.detail_kegiatan.length > 255) {
    alert('Detail kegiatan maksimal 255 karakter!')
    return
  }

  // Debug logging
  console.log('Form Data:', formData)
  console.log('Selected Kegiatan:', selectedKegiatan)

  const fd = new FormData()
  fd.append('kegiatan_id', formData.kegiatan_id.trim())
  fd.append('judul_laporan', formData.judul_laporan.trim())
  fd.append('detail_kegiatan', formData.detail_kegiatan.trim())
  
  if (formData.img) {
    fd.append('img', formData.img)
  }

  // Debug FormData content
  console.log('FormData entries:')
  for (let [key, value] of fd.entries()) {
    console.log(`${key}:`, value)
  }

  const url = isEdit
    ? `http://localhost:5001/api/admin/laporan/${editId}`
    : 'http://localhost:5001/api/admin/laporan'

  const method = isEdit ? 'PUT' : 'POST'

  try {
    console.log('Sending request to:', url)
    
    const res = await fetch(url, {
      method,
      headers: { 
        Authorization: `Bearer ${token}`
        // JANGAN tambah 'Content-Type' untuk FormData, browser akan set otomatis dengan boundary
      },
      body: fd
    })

    const responseText = await res.text()
    console.log('Response status:', res.status)
    console.log('Response text:', responseText)

    let responseData
    try {
      responseData = JSON.parse(responseText)
    } catch (parseError) {
      console.error('Failed to parse response as JSON:', responseText)
      throw new Error('Response bukan JSON valid')
    }

    if (!res.ok) {
      console.error('Error response:', responseData)
      throw new Error(responseData.message || `Error ${res.status}: Gagal menyimpan laporan`)
    }

    alert(responseData.message || 'Laporan berhasil disimpan')
    
    // Reset state
    setShowModal(false)
    setIsEdit(false)
    setEditId(null)
    setSelectedKegiatan(null)
    setPreviewImg(null)
    
    setFormData({
      kegiatan_id: '',
      judul_laporan: '',
      detail_kegiatan: '',
      img: null
    })

    // Refresh data
    fetchData()

  } catch (error) {
    console.error('Submit error:', error)
    alert(`Error: ${error.message}`)
  }
}

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!confirm('Hapus laporan ini?')) return
    const token = localStorage.getItem('token')

    await fetch(`http://localhost:5001/api/admin/laporan/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    })

    fetchData()
  }

 const handlePDF = (item) => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  let y = 15

  // ================= HEADER =================
  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.text('PEMERINTAH KABUPATEN BANDUNG', pageWidth / 2, y, { align: 'center' })
  y += 6
  doc.text('DINAS KESEHATAN', pageWidth / 2, y, { align: 'center' })
  y += 6
  doc.text('PUSKESMAS CICALENGKA DTP', pageWidth / 2, y, { align: 'center' })

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  y += 6
  doc.text(
    'Jln. Raya Cicalengka No.321 Telp. (022) 7949217',
    pageWidth / 2,
    y,
    { align: 'center' }
  )
  y += 5
  doc.text(
    'Desa Cicalengka Kulon Kecamatan Cicalengka Kode Pos 40395',
    pageWidth / 2,
    y,
    { align: 'center' }
  )
  y += 5
  doc.text(
    'E-mail : puskcicalengka_bandungkab@yahoo.co.id',
    pageWidth / 2,
    y,
    { align: 'center' }
  )

  y += 4
  doc.line(15, y, pageWidth - 15, y)
  y += 12

  // ================= JUDUL =================
  doc.setFont("helvetica", "bold")
  doc.setFontSize(14)
  doc.text('LAPORAN PELAKSANAAN TUGAS (LPT)', pageWidth / 2, y, {
    align: 'center'
  })

  y += 15
  doc.setFontSize(11)

  const row = (label, value) => {
    doc.setFont("helvetica", "normal")
    doc.text(label, 20, y)
    doc.text(':', 70, y)
    doc.text(value || '', 75, y)
    y += 8
  }

  // ================= ISI =================
  row('Nama Kegiatan', item.kegiatan?.judul)
  row('Nama', item.nama)
  row('NIP / NRP', item.nip || '')
  row('Pangkat / Golongan', '')
  row('Jabatan', item.jabatan)
  row(
    'Hari / Tanggal',
    new Date(item.kegiatan?.tanggal).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  )
  row(
    'Waktu',
    `${item.kegiatan?.jam_mulai} - ${item.kegiatan?.jam_selesai}`
  )
  row('Tempat Kegiatan', item.kegiatan?.lokasi)

  y += 4
  doc.text('Hasil Kegiatan', 20, y)
  doc.text(':', 70, y)
  y += 6

  const hasil = doc.splitTextToSize(
    item.detail_kegiatan || '',
    pageWidth - 40
  )
  doc.text(hasil, 20, y)

  y += hasil.length * 6 + 20

  // ================= TTD =================
  doc.text(
    `Cicalengka, ${new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })}`,
    pageWidth - 80,
    y
  )

  y += 25

  doc.text('Pelapor', pageWidth - 60, y)
  y += 30

  doc.text('XXX', pageWidth - 60, y, { align: 'center' })
  y += 6
  doc.text('NIP XXX', pageWidth - 60, y, { align: 'center' })

  // ================= FOOTER =================
  doc.setFontSize(10)
  doc.text(
    `Halaman 1`,
    pageWidth - 20,
    pageHeight - 10,
    { align: 'right' }
  )

  doc.save(`LPT-${item.nama}.pdf`)
}

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success"></div>
      </div>
    )
  }

  return (
    <div className="container-fluid p-3">
      <div className="d-flex justify-content-between mb-3">
        <h4>Kelola Laporan</h4>
        <button className="btn btn-success" onClick={() => setShowModal(true)}>
          + Tambah Laporan
        </button>
      </div>

      {/* TABLE */}
      <div className="card">
        <div className="card-body table-responsive">
          <table className="table table-bordered">
            <thead className="table-success">
              <tr>
                <th>Judul</th>
                <th>Tanggal</th>
                <th>Lokasi</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {laporan.map(l => (
                <tr key={l.laporan_id}>
                  <td>{l.judul_laporan}</td>
                  <td>{new Date(l.tanggal_laporan).toLocaleDateString('id-ID')}</td>
                  <td>{l.kegiatan.lokasi}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-primary me-1"
                      title="PDF"
                      onClick={() => handlePDF(l)}
                    >
                      <i className="fas fa-file-pdf"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-outline-warning me-1"
                      title="Edit"
                      onClick={() => openEdit(l)}
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      title="Hapus"
                      onClick={() => handleDelete(l.laporan_id)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal show d-block bg-dark bg-opacity-50">
          <div className="modal-dialog modal-lg">
            <form className="modal-content" onSubmit={handleSubmit}>
              <div className="modal-header bg-success text-white">
                <h5>{isEdit ? 'Edit Laporan' : 'Tambah Laporan'}</h5>
              </div>

              <div className="modal-body">
                <select
                  className="form-select mb-3"
                  value={formData.kegiatan_id}
                  onChange={e => {
                    const k = kegiatanList.find(x => x.id === e.target.value)
                    setSelectedKegiatan(k)
                    setFormData({ ...formData, kegiatan_id: e.target.value })
                  }}
                  required
                >
                  <option value="">-- Pilih Kegiatan --</option>
                  {kegiatanTanpaLaporan.map(k => (
                    <option key={k.id} value={k.id}>
                      {k.id} - {k.judul}
                    </option>
                  ))}
                </select>

                {selectedKegiatan && (
                  <div className="alert alert-light border">
                    <p><strong>Nama:</strong> {selectedKegiatan.judul}</p>
                    <p><strong>Tanggal:</strong>{' '}
                      {new Date(selectedKegiatan.tanggal).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                    <p>
                      <strong>Waktu:</strong>{' '}
                      {selectedKegiatan.jam_mulai} - {selectedKegiatan.jam_selesai}
                    </p>
                  </div>
                )}

                <input
                  className="form-control mb-2"
                  placeholder="Judul Laporan"
                  value={formData.judul_laporan}
                  onChange={e =>
                    setFormData({ ...formData, judul_laporan: e.target.value })
                  }
                  required
                />

                <textarea
                  className="form-control mb-2"
                  placeholder="Detail Kegiatan"
                  value={formData.detail_kegiatan}
                  onChange={e =>
                    setFormData({ ...formData, detail_kegiatan: e.target.value })
                  }
                  required
                />

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={e => {
                    const file = e.target.files[0]
                    setFormData({ ...formData, img: file })

                    if (file) {
                      setPreviewImg(URL.createObjectURL(file))
                    }
                  }}
                />
                {previewImg && (
                <div className="mt-3">
                  <small className="text-muted">Preview Foto Kegiatan</small>
                  <div className="border rounded p-2 mt-1 text-center">
                    <img
                      src={previewImg}
                      alt="Preview"
                      className="img-fluid rounded"
                      style={{ maxHeight: '220px' }}
                    />
                  </div>
                </div>
              )}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </button>
                <button className="btn btn-success">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
