'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

export default function KelolaKaryawanPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState(null)
  const [previewImg, setPreviewImg] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    role: 'admin',
    img: null
  })

  // ================= FETCH DATA =================
  const fetchUsers = useCallback(async () => {
    try {
      setError(null)
      setLoading(true)
      const token = localStorage.getItem('token')
      
      if (!token) {
        throw new Error('Token tidak ditemukan. Silakan login ulang.')
      }
      
      console.log('Fetching users...')
      
      // PERUBAHAN: endpoint sudah tanpa /api
      const res = await fetch('http://localhost:5001/api/superadmin/users', {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      console.log('Response status:', res.status)
      
      if (!res.ok) {
        if (res.status === 401) {
          throw new Error('Sesi telah berakhir. Silakan login ulang.')
        }
        if (res.status === 403) {
          throw new Error('Akses ditolak. Hanya superadmin yang dapat mengakses.')
        }
        throw new Error(`Error ${res.status}: Gagal mengambil data`)
      }

      const data = await res.json()
      console.log('Data received:', data)
      
      setUsers(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching users:', error)
      setError(error.message)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  // ================= OPEN MODAL =================
  const openAddModal = useCallback(() => {
    setIsEdit(false)
    setEditId(null)
    setFormData({
      username: '',
      password: '',
      confirmPassword: '',
      full_name: '',
      role: 'admin',
      img: null
    })
    setPreviewImg(null)
    setShowModal(true)
  }, [])

  const openEditModal = useCallback((user) => {
    setIsEdit(true)
    setEditId(user.id)
    setFormData({
      username: user.username,
      password: '',
      confirmPassword: '',
      full_name: user.full_name || '',
      role: user.role || 'admin',
      img: null
    })
    setPreviewImg(user.img ? `data:image/jpeg;base64,${user.img}` : null)
    setShowModal(true)
  }, [])

  // ================= HANDLE SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (isSubmitting) return
    
    setIsSubmitting(true)

    // Validasi
    if (!formData.username.trim()) {
      alert('Username wajib diisi')
      setIsSubmitting(false)
      return
    }

    if (!formData.full_name.trim()) {
      alert('Nama lengkap wajib diisi')
      setIsSubmitting(false)
      return
    }

    if (!formData.role) {
      alert('Role wajib dipilih')
      setIsSubmitting(false)
      return
    }

    // Validasi password (hanya untuk tambah baru)
    if (!isEdit && (!formData.password || formData.password.length < 6)) {
      alert('Password minimal 6 karakter')
      setIsSubmitting(false)
      return
    }

    if (!isEdit && formData.password !== formData.confirmPassword) {
      alert('Password tidak sama')
      setIsSubmitting(false)
      return
    }

    // Buat FormData
    const fd = new FormData()
    fd.append('username', formData.username.trim())
    fd.append('full_name', formData.full_name.trim())
    fd.append('role', formData.role)
    
    if (formData.password && formData.password.trim() !== '') {
      fd.append('password', formData.password)
    }
    
    if (formData.img) {
      fd.append('img', formData.img)
    }

    try {
      const token = localStorage.getItem('token')
      
      // PERUBAHAN: endpoint sudah tanpa /api
      const url = isEdit
        ? `http://localhost:5001/api/superadmin/users/${editId}`
        : 'http://localhost:5001/api/superadmin/users'

      const method = isEdit ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 
          Authorization: `Bearer ${token}`
          // Jangan tambah Content-Type untuk FormData
        },
        body: fd
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.message || 'Gagal menyimpan data')
      }

      alert(result.message || 'Data berhasil disimpan')
      setShowModal(false)
      fetchUsers()

    } catch (error) {
      console.error('Error:', error)
      alert(error.message || 'Terjadi kesalahan')
    } finally {
      setIsSubmitting(false)
    }
  }

  // ================= DELETE USER =================
  const handleDelete = useCallback(async (id, username) => {
    if (!confirm(`Yakin ingin menghapus pengguna ${username}?`)) return

    try {
      const token = localStorage.getItem('token')
      
      // PERUBAHAN: endpoint sudah tanpa /api
      const res = await fetch(`http://localhost:5001/api/superadmin/users/${id}`, {
        method: 'DELETE',
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.message || 'Gagal menghapus data')
      }

      alert(result.message || 'Pengguna berhasil dihapus')
      fetchUsers()

    } catch (error) {
      console.error('Error:', error)
      alert(error.message || 'Terjadi kesalahan')
    }
  }, [fetchUsers])

  // ================= RESET PASSWORD =================
  const handleResetPassword = useCallback(async (id, username) => {
    const newPassword = prompt(`Masukkan password baru untuk ${username}:`)
    
    if (!newPassword || newPassword.length < 6) {
      alert('Password minimal 6 karakter')
      return
    }

    try {
      const token = localStorage.getItem('token')
      
      // PERUBAHAN: endpoint sudah tanpa /api
      const res = await fetch(`http://localhost:5001/api/superadmin/users/${id}/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ new_password: newPassword })
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.message || 'Gagal reset password')
      }

      alert(result.message || 'Password berhasil direset')

    } catch (error) {
      console.error('Error:', error)
      alert(error.message || 'Terjadi kesalahan')
    }
  }, [])

  // ================= STATISTICS =================
  const stats = useMemo(() => ({
    admin: users.filter(u => u.role === 'admin').length,
    dokter: users.filter(u => u.role === 'dokter').length,
    user: users.filter(u => u.role === 'user').length,
    total: users.length
  }), [users])

  // ================= RENDER FUNCTIONS =================
  const renderRoleBadge = useCallback((role) => {
    const config = {
      superadmin: { color: 'danger', label: 'Super Admin' },
      admin: { color: 'primary', label: 'Admin' },
      dokter: { color: 'success', label: 'Dokter' },
      user: { color: 'secondary', label: 'User' }
    }
    
    const { color, label } = config[role] || { color: 'secondary', label: role }
    
    return (
      <span className={`badge bg-${color}`}>
        {label}
      </span>
    )
  }, [])

  const renderRoleIcon = useCallback((role) => {
    const icons = {
      superadmin: 'fa-crown',
      admin: 'fa-user-shield',
      dokter: 'fa-user-md',
      user: 'fa-user'
    }
    
    return icons[role] || 'fa-user'
  }, [])

  const renderRoleColor = useCallback((role) => {
    const colors = {
      superadmin: 'danger',
      admin: 'primary',
      dokter: 'success',
      user: 'secondary'
    }
    
    return colors[role] || 'secondary'
  }, [])

  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0]
    if (file) {
      // Validasi ukuran file (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file maksimal 2MB')
        return
      }
      
      // Validasi tipe file
      if (!file.type.startsWith('image/')) {
        alert('File harus berupa gambar')
        return
      }
      
      setFormData(prev => ({...prev, img: file}))
      setPreviewImg(URL.createObjectURL(file))
    }
  }, [])

  const closeModal = useCallback(() => {
    setShowModal(false)
    setPreviewImg(null)
    setIsEdit(false)
    setEditId(null)
    setFormData({
      username: '',
      password: '',
      confirmPassword: '',
      full_name: '',
      role: 'admin',
      img: null
    })
  }, [])

  // ================= RENDER LOADING =================
  if (loading) {
    return (
      <div className="container-fluid py-5">
        <div className="text-center">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Memuat...</span>
          </div>
          <p className="mt-2">Memuat data...</p>
        </div>
      </div>
    )
  }

  // ================= RENDER ERROR =================
  if (error) {
    return (
      <div className="container-fluid py-5">
        <div className="alert alert-danger">
          <h5 className="alert-heading">Error!</h5>
          <p>{error}</p>
          <div className="mt-3">
            <button 
              className="btn btn-outline-danger me-2"
              onClick={() => {
                localStorage.removeItem('token')
                window.location.href = '/login'
              }}
            >
              <i className="fas fa-sign-in-alt me-1"></i>Login Ulang
            </button>
            <button 
              className="btn btn-outline-secondary"
              onClick={fetchUsers}
            >
              <i className="fas fa-redo me-1"></i>Coba Lagi
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container-fluid p-3">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1 text-success">Kelola Karyawan</h1>
          <p className="text-muted mb-0">Kelola data admin, dokter, dan petugas lainnya</p>
        </div>
        <button 
          className="btn btn-success"
          onClick={openAddModal}
          disabled={loading}
        >
          <i className="fas fa-plus me-2"></i>Tambah Karyawan
        </button>
      </div>

      {/* STATISTIK */}
      <div className="row mb-4">
        {[
          { key: 'admin', label: 'Admin', icon: 'user-shield', color: 'primary' },
          { key: 'dokter', label: 'Dokter', icon: 'user-md', color: 'success' },
          { key: 'user', label: 'User', icon: 'user', color: 'warning' },
          { key: 'total', label: 'Total', icon: 'users', color: 'info' }
        ].map((stat, index) => (
          <div key={index} className="col-md-3 mb-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h3 className={`text-${stat.color} mb-0`}>
                      {stats[stat.key]}
                    </h3>
                    <p className="text-muted mb-0">{stat.label}</p>
                  </div>
                  <div className={`bg-${stat.color} bg-opacity-10 p-3 rounded-circle`}>
                    <i className={`fas fa-${stat.icon} fa-2x text-${stat.color}`}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TABLE */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="ps-4">Foto</th>
                  <th>Username</th>
                  <th>Nama Lengkap</th>
                  <th>Role</th>
                  <th>Tanggal Daftar</th>
                  <th className="text-end pe-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <div className="text-muted">
                        <i className="fas fa-user-slash fa-3x mb-3 opacity-50"></i>
                        <p className="mb-0">Belum ada data pengguna</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  users.map(user => {
                    const roleColor = renderRoleColor(user.role)
                    const roleIcon = renderRoleIcon(user.role)
                    
                    return (
                      <tr key={user.id}>
                        <td className="ps-4">
                          <div className="position-relative d-inline-block">
                            <img 
                              src={user.img ? `data:image/jpeg;base64,${user.img}` : '/img/default-avatar.png'} 
                              alt="Avatar" 
                              className="rounded-circle border"
                              width="45" 
                              height="45"
                              style={{objectFit: 'cover'}}
                              onError={(e) => {
                                e.target.src = '/img/default-avatar.png'
                                e.target.onerror = null
                              }}
                              loading="lazy"
                            />
                            <span className={`position-absolute bottom-0 end-0 badge rounded-circle p-1 border border-white bg-${roleColor}`}>
                              <i className={`fas fa-xs ${roleIcon}`}></i>
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="fw-bold">@{user.username}</div>
                          <small className="text-muted">ID: {user.id}</small>
                        </td>
                        <td>{user.full_name || '-'}</td>
                        <td>{renderRoleBadge(user.role)}</td>
                        <td>
                          {user.created_at ? 
                            new Date(user.created_at).toLocaleDateString('id-ID') : 
                            '-'
                          }
                        </td>
                        <td className="text-end pe-4">
                          <div className="btn-group btn-group-sm">
                            <button 
                              className="btn btn-outline-warning"
                              onClick={() => openEditModal(user)}
                              title="Edit"
                              disabled={loading}
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button 
                              className="btn btn-outline-info"
                              onClick={() => handleResetPassword(user.id, user.username)}
                              title="Reset Password"
                              disabled={loading}
                            >
                              <i className="fas fa-key"></i>
                            </button>
                            {user.role !== 'superadmin' && (
                              <button 
                                className="btn btn-outline-danger"
                                onClick={() => handleDelete(user.id, user.username)}
                                title="Hapus"
                                disabled={loading}
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL TAMBAH/EDIT */}
      {showModal && (
        <div className="modal fade show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">
                  <i className={`fas fa-${isEdit ? 'edit' : 'plus'} me-2`}></i>
                  {isEdit ? 'Edit' : 'Tambah'} Karyawan
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white"
                  onClick={closeModal}
                  disabled={isSubmitting}
                ></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    {/* FOTO PREVIEW */}
                    <div className="col-md-4 mb-3">
                      <div className="text-center">
                        <div className="border rounded-circle d-inline-block overflow-hidden bg-light" 
                             style={{width: '150px', height: '150px'}}>
                          <img 
                            src={previewImg || '/img/default-avatar.png'} 
                            alt="Preview" 
                            className="img-fluid h-100 w-100"
                            style={{objectFit: 'cover'}}
                            onError={(e) => {
                              e.target.src = '/img/default-avatar.png'
                              e.target.onerror = null
                            }}
                          />
                        </div>
                        <div className="mt-3">
                          <label className="btn btn-sm btn-outline-success mb-0" style={{cursor: 'pointer'}}>
                            <i className="fas fa-camera me-1"></i> Pilih Foto
                            <input 
                              type="file" 
                              className="d-none" 
                              accept="image/*"
                              onChange={handleFileChange}
                              disabled={isSubmitting}
                            />
                          </label>
                          <small className="text-muted d-block mt-1">JPG/PNG, maks 2MB</small>
                        </div>
                      </div>
                    </div>

                    {/* FORM INPUTS */}
                    <div className="col-md-8">
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Username <span className="text-danger">*</span>
                          </label>
                          <input 
                            type="text" 
                            className="form-control"
                            value={formData.username}
                            onChange={e => setFormData(prev => ({...prev, username: e.target.value}))}
                            placeholder="contoh: admin01"
                            required
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            Role <span className="text-danger">*</span>
                          </label>
                          <select 
                            className="form-select"
                            value={formData.role}
                            onChange={e => setFormData(prev => ({...prev, role: e.target.value}))}
                            required
                            disabled={isSubmitting}
                          >
                            <option value="admin">Admin</option>
                            <option value="dokter">Dokter</option>
                            <option value="user">User Biasa</option>
                          </select>
                        </div>

                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Nama Lengkap <span className="text-danger">*</span>
                          </label>
                          <input 
                            type="text" 
                            className="form-control"
                            value={formData.full_name}
                            onChange={e => setFormData(prev => ({...prev, full_name: e.target.value}))}
                            placeholder="Masukkan nama lengkap"
                            required
                            disabled={isSubmitting}
                          />
                        </div>

                        {!isEdit && (
                          <>
                            <div className="col-md-6">
                              <label className="form-label fw-semibold">
                                Password <span className="text-danger">*</span>
                              </label>
                              <input 
                                type="password" 
                                className="form-control"
                                value={formData.password}
                                onChange={e => setFormData(prev => ({...prev, password: e.target.value}))}
                                placeholder="Minimal 6 karakter"
                                required
                                disabled={isSubmitting}
                              />
                            </div>

                            <div className="col-md-6">
                              <label className="form-label fw-semibold">
                                Konfirmasi Password <span className="text-danger">*</span>
                              </label>
                              <input 
                                type="password" 
                                className="form-control"
                                value={formData.confirmPassword}
                                onChange={e => setFormData(prev => ({...prev, confirmPassword: e.target.value}))}
                                placeholder="Ulangi password"
                                required
                                disabled={isSubmitting}
                              />
                            </div>
                          </>
                        )}

                        {isEdit && (
                          <div className="col-12">
                            <div className="alert alert-info mb-0">
                              <small>
                                <i className="fas fa-info-circle me-1"></i>
                                Kosongkan password jika tidak ingin mengubahnya. 
                                Untuk reset password, gunakan tombol <i className="fas fa-key ms-1 me-1"></i> di tabel.
                              </small>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={closeModal}
                    disabled={isSubmitting}
                  >
                    Batal
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-success"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <i className={`fas fa-${isEdit ? 'save' : 'plus'} me-1`}></i>
                        {isEdit ? 'Update' : 'Simpan'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}