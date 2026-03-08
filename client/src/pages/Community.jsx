import React, { useState, useEffect } from 'react';
import { Plus, MessageCircle, Heart, Share2, Search, User } from 'lucide-react';
import { fetchPosts, createPost } from '../api';

const Community = () => {
    const [posts, setPosts] = useState([]);
    const [isPosting, setIsPosting] = useState(false);
    const [newPost, setNewPost] = useState({ title: '', content: '' });

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const res = await fetchPosts();
            setPosts(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    const handleCreate = async () => {
        if (!newPost.title || !newPost.content) return;
        try {
            await createPost({ ...newPost, author: '65e7f0000000000000000001' }); // Mocked ID
            setNewPost({ title: '', content: '' });
            setIsPosting(false);
            loadPosts();
        } catch (e) {
            alert("Error creating post");
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-forest">Krishi Choupal</h1>
                    <p className="text-gray-500">Discuss with fellow farmers and experts.</p>
                </div>
                <button
                    onClick={() => setIsPosting(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={18} /> New Post
                </button>
            </div>

            {isPosting && (
                <div className="card border-earth ring-4 ring-earth/5 animate-in zoom-in-95 duration-200">
                    <div className="space-y-4">
                        <input
                            className="w-full text-lg font-bold outline-none border-b pb-2"
                            placeholder="Post Title (e.g., Best way to handle termites?)"
                            value={newPost.title}
                            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                        />
                        <textarea
                            className="w-full min-h-[120px] outline-none text-gray-700"
                            placeholder="Describe your issue or share your experience..."
                            value={newPost.content}
                            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                        ></textarea>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setIsPosting(false)}
                                className="px-4 py-2 text-gray-400 hover:text-gray-600 font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreate}
                                className="btn-primary"
                            >
                                Publish Post
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-6">
                {posts.map((post, idx) => (
                    <div key={idx} className="card hover:border-gray-200 transition-all group">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full bg-sapling/30 flex items-center justify-center">
                                <User size={20} className="text-meadow" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">{post.author?.name || 'Farmer Mitra'}</p>
                                <p className="text-[10px] text-gray-400">Published {new Date(post.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <h2 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-meadow transition-colors">{post.title}</h2>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                            {post.content}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-6">
                                <button className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors">
                                    <Heart size={18} /> <span className="text-xs font-semibold">{post.likes?.length || 0}</span>
                                </button>
                                <button className="flex items-center gap-2 text-gray-400 hover:text-meadow transition-colors">
                                    <MessageCircle size={18} /> <span className="text-xs font-semibold">{post.comments?.length || 0}</span>
                                </button>
                            </div>
                            <button className="text-gray-400 hover:text-earth transition-colors">
                                <Share2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
                {posts.length === 0 && !isPosting && (
                    <div className="text-center py-10">
                        <p className="text-gray-400 italic">No discussions yet. Be the first to start a conversation!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Community;
