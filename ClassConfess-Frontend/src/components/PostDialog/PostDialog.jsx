import { LockClosedIcon, PaperAirplaneIcon, TagIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAddConfession } from "../../hooks/confession/useAddConfession";
import { useCategory } from "../../hooks/confession/useCategory";

function PostDialog() {
    const [category, setCategory] = useState();
    const [allCategories, setAllCategory] = useState([]);
    const [tags, setTags] = useState("");
    const [confession, setConfession] = useState("");
    const addConfession = useAddConfession();
    const navigate = useNavigate();

    const { data: categories } = useCategory();

    useEffect(() => {
        if (categories?.categories?.length > 0) {
            setAllCategory(categories.categories);
            setCategory(categories.categories[0]?._id);
        }
    }, [categories]);

    const handleSubmit = (e) => {
        e.preventDefault();
        let userDetail = JSON.parse(localStorage.getItem("user"));
        let payload = { category, tags, confession, userId: userDetail?._id };
        addConfession.mutate(payload, {
            onSuccess: () => {
                toast.success("Confession posted successfully!", { position: "top-right", autoClose: 3000 });
                setTimeout(() => navigate("/home"), 1500);
                setCategory("");
                setTags("");
                setConfession("");
            },
            onError: () => {
                toast.error("Failed to post confession. Please try again.", { position: "top-right", autoClose: 3000 });
            },
        });
    };

    return (
        <section className="bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-900 text-white py-12 px-6 min-h-screen flex items-center">
            <ToastContainer />
            <div className="max-w-2xl w-full mx-auto bg-white/10 backdrop-blur-2xl border border-white/30 rounded-3xl p-8 shadow-2xl animate-fadeIn">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <LockClosedIcon className="h-8 w-8 text-pink-400" />
                    <h2 className="text-2xl md:text-3xl font-bold text-white">Post Anonymously</h2>
                </div>
                <p className="text-gray-300 mb-6">
                    All posts are reviewed by AI for safety. Your identity stays anonymous.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Category */}
                    <div>
                        <label className="block mb-2 font-semibold text-white">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full bg-gray-900 border border-white/30 rounded-2xl p-3 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
                        >
                            {allCategories?.map((cat, idx) => (
                                <option
                                    key={idx}
                                    value={cat._id}
                                    className="bg-gray-900 text-white"
                                >
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="block mb-2 font-semibold text-white">
                            <TagIcon className="h-5 w-5 text-pink-400" /> Tags <span className="text-gray-400 text-sm">(Optional)</span>
                        </label>
                        <input
                            type="text"
                            placeholder="study, friends, college (comma separated)"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                            className="w-full bg-gray-900 border border-white/30 rounded-2xl p-3 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
                        />
                    </div>

                    {/* Confession */}
                    <div>
                        <label className="block mb-2 font-semibold text-white">Your Confession</label>
                        <textarea
                            placeholder="Share your thoughts anonymously..."
                            rows="5"
                            value={confession}
                            onChange={(e) => setConfession(e.target.value)}
                            className="w-full bg-gray-900 border border-white/30 rounded-2xl p-3 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
                        />
                        <div className="flex justify-between mt-1 text-gray-400 text-sm">
                            <span>Minimum 10 characters</span>
                            <span>{confession.length} / 500</span>
                        </div>
                    </div>

                    {/* Guidelines */}
                    <div className="bg-white/10 border border-green-500 rounded-2xl p-4 flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <p className="text-gray-300 text-sm">
                            <span className="text-green-400 font-semibold">Community Guidelines:</span> Keep posts respectful. No harassment, hate speech, or harmful content. AI moderation ensures safety.
                        </p>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 hover:scale-[1.02] shadow-xl py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-transform duration-300"
                    >
                        <PaperAirplaneIcon className="h-5 w-5" />
                        Post Anonymously
                    </button>
                </form>
            </div>
        </section>
    );
}

export default PostDialog;
