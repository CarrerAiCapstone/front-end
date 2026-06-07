import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchRoles } from '../services/api';

function LandingPage() {
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRoles().then((data) => setRoles(data.roles || [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedRole) {
      navigate('/onboarding', { state: { roleId: selectedRole } });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-pulse text-gray-400">Sebentar, kami sedang menyiapkan halamanmu...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
      <nav className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="text-xl font-bold text-primary-700">CareerPath AI</div>
        <div className="text-sm text-gray-500">Capstone Coding Camp 2026</div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Sudah sejauh apa kamu siap untuk
          <span className="text-primary-600"> role tech pilihanmu?</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto">
          CareerPath AI membantu kamu membaca posisi saat ini, melihat skill yang masih perlu dikejar,
          lalu menyusun langkah belajar yang terasa masuk akal sebelum mulai melamar.
        </p>
        <p className="mt-4 text-sm text-gray-500 max-w-lg mx-auto">
          Cocok untuk fresh graduate, career switcher, atau siapa pun yang ingin punya gambaran
          lebih jujur tentang kesiapan awal untuk satu role target.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 max-w-md mx-auto">
          <label htmlFor="role-select" className="block text-sm font-medium text-gray-700 mb-2">
            Pilih role yang sedang kamu incar
          </label>
          <select
            id="role-select"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-900"
            required
          >
            <option value="">-- Pilih role dulu --</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={!selectedRole}
            className="mt-4 w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Lihat Gambaran Kesiapan
          </button>
        </form>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto text-center">
          <div>
            <div className="text-2xl font-bold text-primary-600">10</div>
            <div className="text-sm text-gray-500">Role Pilihan</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary-600">Roadmap</div>
            <div className="text-sm text-gray-500">Arah Belajar</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary-600">Gratis</div>
            <div className="text-sm text-gray-500">Untuk Cek Awal</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default LandingPage;
