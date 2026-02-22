import moment from 'moment';
import { useState } from 'react';
import { useAddComment } from '../../hooks/comments/useAddComment';
import { useThreadedComments } from '../../hooks/comments/useThreadedComments';
import { useConfession } from '../../hooks/confession/useConfession';
import { useLikeConfession } from '../../hooks/likes/useLikeConfession';
import { useVote } from '../../hooks/vote/useVote';

export default function ConfessionList({ queryParams }) {
    const [localParams, setLocalParams] = useState(queryParams || {});
    const { data, isLoading, isError, error } = useConfession(localParams);
    const addRemoveLikes = useLikeConfession(); // legacy like (can be removed later)
    const voteMutation = useVote();
    const addCommentMutation = useAddComment();

    const [openComments, setOpenComments] = useState({});
    const [newComments, setNewComments] = useState({});
    const [replyTargets, setReplyTargets] = useState({});

    const toggleComments = (id) => {
        setOpenComments((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const updateLikeForConfession = (confessionId) => {
        const userDetail = JSON.parse(localStorage.getItem('user'));
        addRemoveLikes.mutate({
            userId: userDetail?._id,
            confessionId,
            params: queryParams
        });
    };

    const handleAddComment = (confessionId, parentCommentId) => {
        const key = parentCommentId ? `${confessionId}-${parentCommentId}` : confessionId;
        const commentText = newComments[key]?.trim();
        if (!commentText) return;

        addCommentMutation.mutate({
            confessionId,
            comment: commentText,
            userId: userId,
            parentCommentId,
            params: queryParams
        });
        setNewComments((prev) => ({ ...prev, [key]: '' }));
        if(parentCommentId){
            setReplyTargets(prev => ({ ...prev, [confessionId]: null }));
        }
    };

    const userDetail = JSON.parse(localStorage.getItem('user'));
    const userId = userDetail?._id;
    const userVoteValue = (conf) => conf?.votes?.find(v => v.userId === userId)?.value || 0;
    const castVote = (confessionId, value) => {
        voteMutation.mutate({ confessionId, value, userId, params: queryParams });
    };

    if (isLoading) return <p className="text-white text-center mt-10">Loading Confessions...</p>;
    if (isError) return <p className="text-red-400 text-center mt-10">Error: {error.message}</p>;

    // Sidebar mock data
    const trending = ["Love 💕", "College Life 🎓", "Funny 😂", "Friendship 🤝", "Secrets 🔒"];
    const leaderboard = [
        { user: "Anon123", confessions: 12 },
        { user: "MysteryGirl", confessions: 9 },
        { user: "SilentWhisper", confessions: 7 },
    ];

    return (
        <div className="relative bg-gradient-to-b from-fuchsia-700 via-purple-700 to-indigo-800 min-h-screen p-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">

                {/* Left Sidebar */}
                <aside className="hidden md:flex flex-col gap-6">
                    {/* Trending */}
                    <div className="bg-black/30 rounded-xl p-4 shadow-md">
                        <h3 className="text-pink-300 font-semibold mb-3">🔥 Trending</h3>
                        <div className="flex flex-wrap gap-2">
                            {trending.map((tag, idx) => (
                                <span
                                    key={idx}
                                    className="bg-pink-500/20 px-3 py-1 text-sm rounded-full text-pink-200 hover:bg-pink-500/40 transition"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Quick Post */}
                    <div className="bg-black/30 rounded-xl p-4 text-center shadow-md">
                        <h3 className="text-fuchsia-300 font-semibold mb-2">Got something?</h3>
                        <a
                            href="/post"
                            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full shadow-md hover:scale-[1.02] transition"
                        >
                            Post a Confession
                        </a>
                    </div>
                </aside>

                {/* Confession Feed (Center) */}
                <main className="md:col-span-2 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
                            Confessions
                        </h2>
                        <div className="flex items-center gap-2 bg-black/30 rounded-full px-3 py-2">
                            {['new','top','hot'].map(opt => (
                                <button key={opt}
                                    onClick={() => setLocalParams(p => ({ ...p, sort: opt }))}
                                    className={`text-sm px-3 py-1 rounded-full capitalize transition ${localParams.sort===opt || (!localParams.sort && opt==='new') ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' : 'text-pink-200 hover:bg-pink-500/20'}`}>{opt}</button>
                            ))}
                        </div>
                    </div>

                    {data?.confessions?.map((conf) => (
                        <div
                            key={conf._id}
                            className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-3xl p-6 mb-4 shadow-lg"
                        >
                            {/* Category */}
                            {conf?.categoryData && (
                                <div className="flex items-start mb-3">
                                    <div className="text-xs font-semibold px-2 py-1 rounded-full bg-pink-500/20 text-pink-300">
                                        {conf.categoryData.name}
                                    </div>
                                </div>
                            )}

                            {/* Confession Text */}
                            <div className="text-white text-lg md:text-xl font-medium mb-4 drop-shadow-sm">
                                {conf.confession}
                            </div>

                            {/* Meta Info */}
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-3">
                                <div className="flex items-center gap-1">
                                    <button
                                        className={`px-2 py-1 rounded-lg ${userVoteValue(conf)===1 ? 'bg-pink-500/40 text-pink-100' : 'hover:bg-pink-500/20'} transition`}
                                        onClick={() => castVote(conf._id, 1)}
                                    >⬆</button>
                                    <span className="min-w-[2rem] text-center font-semibold text-white">{conf.score ?? (conf.upvotes||0) - (conf.downvotes||0)}</span>
                                    <button
                                        className={`px-2 py-1 rounded-lg ${userVoteValue(conf)===-1 ? 'bg-purple-500/40 text-pink-100' : 'hover:bg-purple-500/20'} transition`}
                                        onClick={() => castVote(conf._id, -1)}
                                    >⬇</button>
                                </div>
                                <span
                                    onClick={() => toggleComments(conf._id)}
                                    className="cursor-pointer hover:text-white transition"
                                >
                                    💬 {conf.comments?.length || 0} Comments
                                </span>
                                <span>{moment(conf.createdAt).fromNow()}</span>
                            </div>

                            {/* Comments Section */}
                            {openComments[conf._id] && (
                                <ThreadedComments confession={conf} confessionId={conf._id} onAdd={handleAddComment} newComments={newComments} setNewComments={setNewComments} replyTargets={replyTargets} setReplyTargets={setReplyTargets} />
                            )}
                        </div>
                    ))}
                </main>

                {/* Right Sidebar */}
                <aside className="hidden md:flex flex-col gap-6">
                    {/* Leaderboard */}
                    <div className="bg-black/30 rounded-xl p-4 shadow-md">
                        <h3 className="text-pink-300 font-semibold mb-3">🏆 Top Contributors</h3>
                        <ul className="space-y-2 text-sm">
                            {leaderboard.map((user, idx) => (
                                <li key={idx} className="flex justify-between text-gray-300">
                                    <span>{user.user}</span>
                                    <span className="text-gray-400">{user.confessions} posts</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Community Stats */}
                    <div className="bg-black/30 rounded-xl p-4 text-center shadow-md">
                        <h3 className="text-fuchsia-300 font-semibold mb-2">📊 Community Stats</h3>
                        <p className="text-gray-300 text-sm">
                            Total Confessions: <span className="text-white font-bold">1,248</span>
                        </p>
                        <p className="text-gray-300 text-sm">
                            Total Comments: <span className="text-white font-bold">3,762</span>
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
}

function ThreadedComments({ confessionId, confession, onAdd, newComments, setNewComments, replyTargets, setReplyTargets }) {
    const { data, isLoading } = useThreadedComments(confessionId, true);
    const comments = data?.comments || confession.comments || [];

    const renderNode = (node, depth = 0) => {
        const key = `${confessionId}-${node._id}`;
        return (
            <div key={node._id} className="mt-2" style={{ marginLeft: depth * 16 }}>
                <div className="bg-white/10 p-2 rounded-lg text-white">
                    <div className="text-gray-300 text-xs mb-1 flex items-center gap-2">
                        <span>{moment(node.createdAt).fromNow()}</span>
                        <button className="text-pink-300 text-[11px] hover:underline" onClick={() => setReplyTargets(p => ({ ...p, [confessionId]: node._id }))}>Reply</button>
                    </div>
                    <div className="text-sm whitespace-pre-wrap">{node.comment}</div>
                </div>
                {replyTargets[confessionId] === node._id && (
                    <div className="flex items-center gap-2 mt-2">
                        <input
                            type="text"
                            value={newComments[key] || ''}
                            onChange={(e) => setNewComments(prev => ({ ...prev, [key]: e.target.value }))}
                            placeholder="Reply..."
                            className="flex-1 border border-white/30 rounded-2xl px-3 py-1 text-sm bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                        <button onClick={() => onAdd(confessionId, node._id)} className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-2xl text-sm">Post</button>
                        <button onClick={() => setReplyTargets(p => ({ ...p, [confessionId]: null }))} className="text-xs text-gray-300 hover:text-white">Cancel</button>
                    </div>
                )}
                {node.children && node.children.map(child => renderNode(child, depth + 1))}
            </div>
        );
    };

    return (
        <div className="mt-3 border-t border-white/20 pt-3 space-y-3">
            {isLoading && <p className="text-gray-300 text-sm">Loading...</p>}
            {!isLoading && comments.length === 0 && <p className="text-gray-300 text-sm">No comments yet.</p>}
            {!isLoading && comments.map(c => renderNode(c))}
            {/* Root comment input */}
            <div className="flex items-center gap-2 mt-2">
                <input
                    type="text"
                    value={newComments[confessionId] || ''}
                    onChange={(e) => setNewComments(prev => ({ ...prev, [confessionId]: e.target.value }))}
                    placeholder="Write a comment..."
                    className="flex-1 border border-white/30 rounded-2xl px-3 py-1 text-sm bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-pink-400 backdrop-blur-sm transition"
                />
                <button
                    onClick={() => onAdd(confessionId, null)}
                    className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 text-white px-4 py-1 rounded-2xl text-sm shadow-lg hover:scale-[1.02] transition-transform"
                >Post</button>
            </div>
        </div>
    );
}
