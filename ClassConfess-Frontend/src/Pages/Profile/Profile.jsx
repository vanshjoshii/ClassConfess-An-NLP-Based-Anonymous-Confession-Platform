import moment from 'moment';
import Footer from '../../components/Footer/Footer';
import Navbar from '../../components/Navbar/Navbar';
import { useConfession } from '../../hooks/confession/useConfession';
import { useDeleteConfession } from '../../hooks/confession/useDeleteConfession';

export default function Profile() {
  const user = JSON.parse(localStorage.getItem('user'));
  const { data, isLoading, isError, error } = useConfession({ userId: user?._id });
  const deleteMutation = useDeleteConfession();

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this confession?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-purple-900 min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8 text-white">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg mb-8">My Confessions</h1>

        {isLoading && <p className="text-center text-gray-300">Loading your confessions...</p>}
        {isError && <p className="text-center text-red-400">Error: {error.message}</p>}
        
        <div className="space-y-6">
          {data?.confessions && data.confessions.length > 0 ? (
            data.confessions.map((conf) => (
              <div key={conf._id} className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-2xl p-5 shadow-lg relative group">
                <p className="text-lg mb-3">{conf.confession}</p>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>{moment(conf.createdAt).fromNow()}</span>
                  <button
                    onClick={() => handleDelete(conf._id)}
                    className="bg-red-500/20 text-red-400 hover:bg-red-500/40 px-3 py-1 rounded-lg transition opacity-0 group-hover:opacity-100"
                    disabled={deleteMutation.isLoading}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            !isLoading && (
              <div className="text-center py-16 bg-black/20 rounded-2xl">
                <p className="text-gray-400">You haven't posted any confessions yet.</p>
              </div>
            )
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
