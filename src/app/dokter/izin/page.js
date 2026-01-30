'use client'
import { useState, useEffect } from 'react'

export default function IzinPage() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    jenis_izin: 'Sakit',
    tanggal_awal: '',
    tanggal_akhir: '',
    alasan: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const token = localStorage.getItem('token')
    if (!token) {
      alert("Error: Token tidak ditemukan. Silakan login kembali.")
      return
    }

    // Validasi
    if (!form.tanggal_awal || !form.tanggal_akhir || !form.alasan) {
      alert("Harap isi semua field")
      return
    }

    setLoading(true)

    try {
      console.log('📤 Mengirim data:', form)
      
      const res = await fetch('http://localhost:5001/api/izin', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        // JANGAN kirim user_id, backend ambil dari token
        body: JSON.stringify({
          jenis_izin: form.jenis_izin,
          tanggal_awal: form.tanggal_awal,
          tanggal_akhir: form.tanggal_akhir,
          alasan: form.alasan
        })
      })

      console.log('📥 Response status:', res.status)
      
      const result = await res.json()
      console.log('📥 Response data:', result)

      if (res.ok && result.success) {
        alert("✅ " + result.message)
        // Reset form
        setForm({
          jenis_izin: 'Sakit',
          tanggal_awal: '',
          tanggal_akhir: '',
          alasan: ''
        })
      } else {
        alert("❌ " + (result.message || 'Gagal mengajukan izin'))
      }
    } catch (err) {
      console.error("Fetch error:", err)
      alert("❌ Terjadi kesalahan koneksi ke server.")
    } finally {
      setLoading(false)
    }
  }

  // Format tanggal hari ini
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-success text-white">
              <h4 className="mb-0">Form Pengajuan Izin</h4>
            </div>
            
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Jenis Izin *</label>
                  <select 
                    className="form-control"
                    value={form.jenis_izin}
                    onChange={(e) => setForm({...form, jenis_izin: e.target.value})}
                    disabled={loading}
                  >
                    <option value="Sakit">Sakit</option>
                    <option value="Cuti">Cuti</option>
                    <option value="Pulang Cepat">Pulang Cepat</option>
                  </select>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Tanggal Mulai *</label>
                    <input 
                      type="date"
                      className="form-control"
                      value={form.tanggal_awal}
                      onChange={(e) => setForm({...form, tanggal_awal: e.target.value})}
                      min={today}
                      required
                      disabled={loading}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Tanggal Berakhir *</label>
                    <input 
                      type="date"
                      className="form-control"
                      value={form.tanggal_akhir}
                      onChange={(e) => setForm({...form, tanggal_akhir: e.target.value})}
                      min={form.tanggal_awal || today}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Alasan *</label>
                  <textarea 
                    className="form-control"
                    rows="3"
                    value={form.alasan}
                    onChange={(e) => setForm({...form, alasan: e.target.value})}
                    placeholder="Jelaskan alasan izin..."
                    required
                    disabled={loading}
                  ></textarea>
                </div>

                <div className="d-grid">
                  <button 
                    type="submit" 
                    className="btn btn-success btn-lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Mengirim...
                      </>
                    ) : (
                      'Ajukan Izin'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}