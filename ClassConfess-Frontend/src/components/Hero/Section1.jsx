import { ChatBubbleBottomCenterTextIcon, MegaphoneIcon, ShieldCheckIcon, SparklesIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from 'react';
import { useCategory } from '../../hooks/confession/useCategory';

function Section1({ setQueryParams }) {
  const [allCategories, setAllCategory] = useState();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: categories } = useCategory();

  useEffect(() => {
    if (categories?.categories?.length > 0) {
      let cat = [{ id: 'all', name: 'All' }];
      let catList = categories?.categories?.map((cat) => ({ id: cat._id, name: cat.name }));
      setAllCategory([...cat, ...catList]);
    }
  }, [categories]);

  const handleCategories = (catId) => {
    setSelectedCategory(catId);
    setQueryParams((prev) => ({ ...prev, category: catId === 'all' ? '' : catId }));
  };

  return (
    <section className="relative bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-900 text-white overflow-hidden">

      {/* Background decorative objects */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-pink-500/30 rounded-full blur-3xl animate-floatSlow"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-floatSlow"></div>
        <div className="absolute top-1/3 right-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-2xl animate-floatSlow"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center space-y-10">

        {/* Hero Section */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-fuchsia-500 to-purple-400">
            Speak Your Mind
          </span>
          <br />
          <span className="text-white/90">Anonymously & Safely</span>
        </h1>

        <p className="mt-4 text-gray-200 max-w-2xl mx-auto text-lg md:text-xl">
          Join thousands of students sharing their <span className="font-semibold text-pink-300">stories</span>, <span className="font-semibold text-purple-300">thoughts</span>, and <span className="font-semibold text-fuchsia-300">experiences</span> without fear.
          A safe, moderated space where your voice matters.
        </p>

        {/* CTA with Icon */}
        <div className="mt-6 flex justify-center">
          <a
            href="/post"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 text-white px-8 py-3 rounded-3xl shadow-xl hover:scale-[1.05] transition-transform font-semibold"
          >
            <MegaphoneIcon className="h-5 w-5" />
            Share Your Story
          </a>
        </div>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition">
            <ShieldCheckIcon className="h-8 w-8 text-pink-400 mb-3" />
            <h3 className="font-semibold text-lg mb-1">Complete Anonymity</h3>
            <p className="text-sm text-gray-300">Your identity is fully protected while you express yourself.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition">
            <SparklesIcon className="h-8 w-8 text-fuchsia-400 mb-3" />
            <h3 className="font-semibold text-lg mb-1">AI Moderation</h3>
            <p className="text-sm text-gray-300">Smart AI ensures a positive and safe community space.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition">
            <UserGroupIcon className="h-8 w-8 text-purple-400 mb-3" />
            <h3 className="font-semibold text-lg mb-1">Supportive Community</h3>
            <p className="text-sm text-gray-300">Find encouragement and support from like-minded peers.</p>
          </div>
        </div>

        {/* Extra visual block to objectify */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-10">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-md w-full md:w-1/3 hover:scale-[1.02] transition">
            <ChatBubbleBottomCenterTextIcon className="h-8 w-8 text-cyan-400 mb-3" />
            <h4 className="text-lg font-semibold">Real Conversations</h4>
            <p className="text-sm text-gray-300">Read stories and confessions that truly reflect student life.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-md w-full md:w-1/3 hover:scale-[1.02] transition">
            <MegaphoneIcon className="h-8 w-8 text-indigo-400 mb-3" />
            <h4 className="text-lg font-semibold">Your Voice Matters</h4>
            <p className="text-sm text-gray-300">Every story adds to the collective experience of the community.</p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {allCategories?.map((cat) => (
            <button
              key={cat?.id}
              onClick={() => handleCategories(cat?.id)}
              className={`px-5 py-2 rounded-full font-medium transition ${cat?.id === selectedCategory
                ? "bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 text-white shadow-md"
                : "bg-white/10 text-gray-200 hover:bg-white/20"
                }`}
            >
              {cat?.name}
            </button>
          ))}
        </div>

      </div>

      {/* Smooth blend into ConfessionList */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-b from-transparent via-purple-900/60 to-purple-900 pointer-events-none rounded-b-3xl"></div>
    </section>
  );
}

export default Section1;
