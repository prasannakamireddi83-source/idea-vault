// src/pages/SocialHub.jsx
import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/NavBar";
import "./SocialHub.css";

const SocialHub = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

  // Load data from localStorage
  const loadFromStorage = (key, defaultValue) => {
    const stored = localStorage.getItem(`socialhub_${key}`);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return defaultValue;
      }
    }
    return defaultValue;
  };

  // Save data to localStorage
  const saveToStorage = (key, data) => {
    localStorage.setItem(`socialhub_${key}`, JSON.stringify(data));
  };

  const [users, setUsers] = useState(() => {
    const defaultUsers = [
      {
        id: 1,
        name: "Alex Morgan",
        username: "@alex_morgan",
        avatar: "https://i.pravatar.cc/150?img=1",
        bio: "Full-stack developer & AI enthusiast. Building the future with code 🚀",
        followers: 2340,
        following: 156,
        ideas: 24,
        isFollowing: false,
        location: "San Francisco, CA",
        joinDate: "2023-08-15",
        skills: ["React", "Node.js", "AI/ML"],
        verified: true
      },
      {
        id: 2,
        name: "Sarah Chen",
        username: "@sarah_chen",
        avatar: "https://i.pravatar.cc/150?img=2",
        bio: "Product designer passionate about UX. Creating beautiful experiences ✨",
        followers: 1890,
        following: 234,
        ideas: 18,
        isFollowing: true,
        location: "New York, NY",
        joinDate: "2023-10-01",
        skills: ["UI/UX", "Figma", "Design Systems"],
        verified: false
      },
      {
        id: 3,
        name: "Marcus Johnson",
        username: "@marcus_j",
        avatar: "https://i.pravatar.cc/150?img=3",
        bio: "Data scientist exploring the intersection of data and creativity 📊",
        followers: 3420,
        following: 89,
        ideas: 31,
        isFollowing: false,
        location: "Austin, TX",
        joinDate: "2023-06-20",
        skills: ["Python", "Data Science", "Analytics"],
        verified: true
      },
      {
        id: 4,
        name: "Emily Watson",
        username: "@emily_w",
        avatar: "https://i.pravatar.cc/150?img=4",
        bio: "Startup founder. Turning ideas into reality 💡",
        followers: 5670,
        following: 432,
        ideas: 42,
        isFollowing: true,
        location: "London, UK",
        joinDate: "2023-04-10",
        skills: ["Entrepreneurship", "Marketing", "Leadership"],
        verified: true
      },
      {
        id: 5,
        name: "David Kim",
        username: "@david_kim",
        avatar: "https://i.pravatar.cc/150?img=5",
        bio: "Mobile developer specializing in React Native. Love building apps 📱",
        followers: 1230,
        following: 178,
        ideas: 15,
        isFollowing: false,
        location: "Seattle, WA",
        joinDate: "2023-11-05",
        skills: ["React Native", "iOS", "Android"],
        verified: false
      },
      {
        id: 6,
        name: "Jessica Taylor",
        username: "@jess_taylor",
        avatar: "https://i.pravatar.cc/150?img=6",
        bio: "Cloud architect and DevOps advocate ☁️",
        followers: 2100,
        following: 245,
        ideas: 22,
        isFollowing: true,
        location: "Toronto, Canada",
        joinDate: "2023-07-18",
        skills: ["AWS", "Docker", "Kubernetes"],
        verified: false
      }
    ];
    return loadFromStorage('users', defaultUsers);
  });

  const [ideas, setIdeas] = useState(() => {
    const defaultIdeas = [
      {
        id: 1,
        userId: 1,
        title: "AI-Powered Code Review Assistant",
        description: "An intelligent tool that reviews pull requests and suggests improvements automatically. Uses GPT-4 to understand context and provide meaningful feedback.",
        category: "AI Tool",
        likes: 234,
        comments: [],
        shares: 12,
        createdAt: "2024-01-15T10:30:00Z",
        isLiked: false,
        tags: ["AI", "Developer Tools", "Automation"]
      },
      {
        id: 2,
        userId: 2,
        title: "Smart Home Energy Optimizer",
        description: "IoT device that learns your habits and optimizes energy consumption, reducing bills by up to 30% while maintaining comfort.",
        category: "IoT",
        likes: 567,
        comments: [
          { id: 1, userId: 1, text: "This is brilliant! When will it be available?", createdAt: "2024-01-14T16:00:00Z" },
          { id: 2, userId: 3, text: "Love the energy saving concept!", createdAt: "2024-01-14T17:30:00Z" }
        ],
        shares: 34,
        createdAt: "2024-01-14T15:20:00Z",
        isLiked: true,
        tags: ["IoT", "Smart Home", "Sustainability"]
      },
      {
        id: 3,
        userId: 3,
        title: "Real-time Collaborative Whiteboard",
        description: "Web-based whiteboard with real-time collaboration, AI shape recognition, and video call integration for remote teams.",
        category: "Productivity",
        likes: 890,
        comments: [
          { id: 1, userId: 2, text: "We need this for our remote team!", createdAt: "2024-01-13T10:00:00Z" }
        ],
        shares: 67,
        createdAt: "2024-01-13T09:45:00Z",
        isLiked: false,
        tags: ["Collaboration", "Remote Work", "Design"]
      },
      {
        id: 4,
        userId: 4,
        title: "Mental Health Chatbot",
        description: "AI-powered chatbot providing 24/7 mental health support with cognitive behavioral therapy techniques and mood tracking.",
        category: "Healthcare",
        likes: 1245,
        comments: [
          { id: 1, userId: 5, text: "This could help so many people!", createdAt: "2024-01-12T15:00:00Z" },
          { id: 2, userId: 1, text: "Is it HIPAA compliant?", createdAt: "2024-01-12T16:30:00Z" },
          { id: 3, userId: 6, text: "Great initiative for mental health awareness", createdAt: "2024-01-12T18:00:00Z" }
        ],
        shares: 89,
        createdAt: "2024-01-12T14:15:00Z",
        isLiked: true,
        tags: ["Healthcare", "AI", "Wellness"]
      },
      {
        id: 5,
        userId: 5,
        title: "AR Navigation for Indoor Spaces",
        description: "Mobile app using AR to navigate complex indoor spaces like malls, airports, and hospitals with turn-by-turn directions.",
        category: "AR/VR",
        likes: 456,
        comments: [],
        shares: 23,
        createdAt: "2024-01-11T11:00:00Z",
        isLiked: false,
        tags: ["AR", "Navigation", "Mobile"]
      },
      {
        id: 6,
        userId: 1,
        title: "Voice-Activated Task Manager",
        description: "Voice-first task management system that integrates with your calendar, email, and messaging apps.",
        category: "Productivity",
        likes: 678,
        comments: [
          { id: 1, userId: 4, text: "Voice control is the future!", createdAt: "2024-01-10T17:00:00Z" }
        ],
        shares: 45,
        createdAt: "2024-01-10T16:30:00Z",
        isLiked: false,
        tags: ["Voice", "Productivity", "AI"]
      },
      {
        id: 7,
        userId: 6,
        title: "Blockchain-Based Digital Identity",
        description: "Decentralized identity management system giving users control over their personal data across platforms.",
        category: "Blockchain",
        likes: 345,
        comments: [],
        shares: 28,
        createdAt: "2024-01-09T13:20:00Z",
        isLiked: true,
        tags: ["Blockchain", "Security", "Identity"]
      },
      {
        id: 8,
        userId: 3,
        title: "Automated Resume Screener",
        description: "AI tool that screens resumes objectively, reducing bias and finding the best candidates faster.",
        category: "HR Tech",
        likes: 789,
        comments: [
          { id: 1, userId: 2, text: "This would save so much time!", createdAt: "2024-01-08T11:00:00Z" },
          { id: 2, userId: 4, text: "Does it work with ATS systems?", createdAt: "2024-01-08T13:00:00Z" }
        ],
        shares: 56,
        createdAt: "2024-01-08T10:15:00Z",
        isLiked: false,
        tags: ["HR", "AI", "Recruitment"]
      }
    ];
    return loadFromStorage('ideas', defaultIdeas);
  });

  const [conversations, setConversations] = useState(() => {
    const stored = loadFromStorage('conversations', {});
    return stored;
  });

  const [myNetworkPosts, setMyNetworkPosts] = useState(() => {
    const defaultPosts = [
      {
        id: 1,
        type: "collaboration",
        title: "Looking for React Native Developer",
        description: "Seeking a React Native developer to collaborate on an exciting fintech app project. Equity based.",
        postedBy: "TechStartup Hub",
        postedAt: "2024-01-15T08:00:00Z",
        interested: 24,
        tags: ["Collaboration", "React Native", "Fintech"]
      },
      {
        id: 2,
        type: "event",
        title: "AI Innovation Summit 2024",
        description: "Join us for a virtual summit featuring top AI innovators. Free registration!",
        postedBy: "AI Community",
        postedAt: "2024-01-14T10:00:00Z",
        attendees: 156,
        tags: ["Event", "AI", "Networking"]
      },
      {
        id: 3,
        type: "job",
        title: "Senior Product Designer Wanted",
        description: "Remote position at a fast-growing startup. Competitive salary + equity.",
        postedBy: "DesignRecruit",
        postedAt: "2024-01-13T14:00:00Z",
        applicants: 45,
        tags: ["Job", "Design", "Remote"]
      },
      {
        id: 4,
        type: "resource",
        title: "Free Figma Component Library",
        description: "Open-source design system with 500+ components. Perfect for startups.",
        postedBy: "DesignCommunity",
        postedAt: "2024-01-12T09:00:00Z",
        downloads: 1230,
        tags: ["Resource", "Figma", "Free"]
      }
    ];
    return loadFromStorage('networkPosts', defaultPosts);
  });

  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedMessageUser, setSelectedMessageUser] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [currentMessageThread, setCurrentMessageThread] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("explore");
  const [selectedUser, setSelectedUser] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});
  const [showToast, setShowToast] = useState(null);
  const [notificationCount, setNotificationCount] = useState(0);
  const [sortBy, setSortBy] = useState("recent");
  const [expandedComments, setExpandedComments] = useState({});
  const [interestedEvents, setInterestedEvents] = useState(() => loadFromStorage('interestedEvents', {}));

  const searchInputRef = useRef(null);
  const modalRef = useRef(null);
  const messageModalRef = useRef(null);
  const messageInputRef = useRef(null);
  const messageThreadRef = useRef(null);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    saveToStorage('users', users);
  }, [users]);

  useEffect(() => {
    saveToStorage('ideas', ideas);
  }, [ideas]);

  useEffect(() => {
    if (Object.keys(conversations).length > 0) {
      saveToStorage('conversations', conversations);
    }
  }, [conversations]);

  useEffect(() => {
    saveToStorage('networkPosts', myNetworkPosts);
  }, [myNetworkPosts]);

  useEffect(() => {
    saveToStorage('interestedEvents', interestedEvents);
  }, [interestedEvents]);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarOpen && sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  // Show toast notification
  const showNotification = useCallback((message, type = "success") => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
    setNotificationCount(prev => prev + 1);
  }, []);

  // Send message function
  const sendMessage = useCallback(() => {
    if (!messageText.trim() || !selectedMessageUser) return;

    const newMessage = {
      id: Date.now(),
      fromUserId: 0,
      toUserId: selectedMessageUser.id,
      text: messageText,
      createdAt: new Date().toISOString(),
      isOwn: true
    };

    setConversations(prev => {
      const existingConversation = prev[selectedMessageUser.id] || [];
      const updated = {
        ...prev,
        [selectedMessageUser.id]: [...existingConversation, newMessage]
      };
      saveToStorage('conversations', updated);
      return updated;
    });

    setCurrentMessageThread(prev => [...prev, newMessage]);
    showNotification(`Message sent to ${selectedMessageUser.name}! 📨`, "success");
    setMessageText("");
    
    setTimeout(() => {
      if (messageThreadRef.current) {
        messageThreadRef.current.scrollTop = messageThreadRef.current.scrollHeight;
      }
    }, 100);
  }, [messageText, selectedMessageUser, showNotification]);

  // Open message modal
  const openMessageModal = useCallback((user) => {
    setSelectedMessageUser(user);
    setShowMessageModal(true);
    setMessageText("");
    
    const storedConversations = loadFromStorage('conversations', {});
    const existingMessages = storedConversations[user.id] || [];
    setCurrentMessageThread([...existingMessages]);
    
    setTimeout(() => {
      if (messageInputRef.current) {
        messageInputRef.current.focus();
      }
      if (messageThreadRef.current) {
        messageThreadRef.current.scrollTop = messageThreadRef.current.scrollHeight;
      }
    }, 200);
  }, []);

  // Close message modal
  const closeMessageModal = useCallback(() => {
    if (selectedMessageUser && currentMessageThread.length > 0) {
      setConversations(prev => {
        const updated = {
          ...prev,
          [selectedMessageUser.id]: currentMessageThread
        };
        saveToStorage('conversations', updated);
        return updated;
      });
    }
    
    setShowMessageModal(false);
    setSelectedMessageUser(null);
    setCurrentMessageThread([]);
    setMessageText("");
  }, [selectedMessageUser, currentMessageThread]);

  // Handle Enter key for message input
  const handleMessageKeyPress = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }, [sendMessage]);

  // Follow/Unfollow user
  const toggleFollow = useCallback((userId) => {
    setUsers(prevUsers => 
      prevUsers.map(user => {
        if (user.id === userId) {
          const isFollowing = !user.isFollowing;
          showNotification(
            isFollowing ? `✅ Following ${user.name}` : `❌ Unfollowed ${user.name}`,
            "success"
          );
          return { 
            ...user, 
            isFollowing,
            followers: isFollowing ? user.followers + 1 : user.followers - 1
          };
        }
        return user;
      })
    );
  }, [showNotification]);

  // Like/Unlike idea
  const toggleLike = useCallback((ideaId) => {
    setIdeas(prevIdeas =>
      prevIdeas.map(idea => {
        if (idea.id === ideaId) {
          const isLiked = !idea.isLiked;
          if (isLiked) {
            showNotification("❤️ Liked this idea!", "success");
          }
          return {
            ...idea,
            isLiked,
            likes: isLiked ? idea.likes + 1 : idea.likes - 1
          };
        }
        return idea;
      })
    );
  }, [showNotification]);

  // Add comment
  const addComment = useCallback((ideaId) => {
    const comment = commentInputs[ideaId];
    if (!comment || !comment.trim()) return;

    const newComment = {
      id: Date.now(),
      userId: 0,
      text: comment,
      createdAt: new Date().toISOString()
    };

    setIdeas(prevIdeas =>
      prevIdeas.map(idea => {
        if (idea.id === ideaId) {
          showNotification("💬 Comment added!", "info");
          return {
            ...idea,
            comments: [...idea.comments, newComment]
          };
        }
        return idea;
      })
    );
    
    setCommentInputs(prev => ({ ...prev, [ideaId]: "" }));
  }, [commentInputs, showNotification]);

  // Share idea
  const shareIdea = useCallback((ideaId, title) => {
    navigator.clipboard.writeText(`Check out this idea: ${title}`);
    showNotification("📋 Link copied to clipboard!", "info");
    setIdeas(prevIdeas =>
      prevIdeas.map(idea => {
        if (idea.id === ideaId) {
          return {
            ...idea,
            shares: idea.shares + 1
          };
        }
        return idea;
      })
    );
  }, [showNotification]);

  // Toggle comments visibility
  const toggleComments = useCallback((ideaId) => {
    setExpandedComments(prev => ({
      ...prev,
      [ideaId]: !prev[ideaId]
    }));
  }, []);

  // Get user by ID
  const getUserById = useCallback((userId) => {
    return users.find(user => user.id === userId);
  }, [users]);

  // Handle interest in network post
  const handleInterest = useCallback((postId, type) => {
    setInterestedEvents(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
    
    const post = myNetworkPosts.find(p => p.id === postId);
    if (!interestedEvents[postId]) {
      const messages = {
        collaboration: "🤝 Interest expressed for collaboration!",
        event: "🎉 Registered for event!",
        job: "📄 Application submitted!",
        resource: "📚 Resource downloaded!"
      };
      showNotification(messages[type] || "Action completed!", "success");
    }
  }, [myNetworkPosts, interestedEvents, showNotification]);

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    let filtered = users.filter(user => {
      const matchesSearch = searchTerm === "" || 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
      
      if (activeTab === "following") {
        return matchesSearch && user.isFollowing;
      }
      
      return matchesSearch;
    });

    filtered.sort((a, b) => b.followers - a.followers);
    return filtered;
  }, [users, searchTerm, activeTab]);

  // Filter and sort ideas
  const filteredIdeas = useMemo(() => {
    let filtered = ideas.filter(idea => {
      const user = getUserById(idea.userId);
      const matchesSearch = searchTerm === "" ||
        idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        idea.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        idea.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (user && user.name.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === "All" || idea.category === selectedCategory;
      
      if (activeTab === "following") {
        const user = getUserById(idea.userId);
        return matchesSearch && matchesCategory && user && user.isFollowing;
      }
      
      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case "recent":
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "popular":
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case "most-commented":
        filtered.sort((a, b) => b.comments.length - a.comments.length);
        break;
      default:
        break;
    }
    
    return filtered;
  }, [ideas, searchTerm, selectedCategory, activeTab, sortBy, getUserById]);

  // Filter network posts
  const filteredNetworkPosts = useMemo(() => {
    if (searchTerm === "") return myNetworkPosts;
    return myNetworkPosts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [myNetworkPosts, searchTerm]);

  // Categories for filtering
  const categories = useMemo(() => {
    return ["All", ...new Set(ideas.map(idea => idea.category))];
  }, [ideas]);

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  // Format time
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Get comment user name
  const getCommentUserName = (userId) => {
    if (userId === 0) return "You";
    const user = users.find(u => u.id === userId);
    return user ? user.name : "Anonymous";
  };

  // Get random color for avatar background
  const getAvatarColor = (name) => {
    const colors = [
      "#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", 
      "#ef4444", "#f59e0b", "#10b981", "#06b6d4"
    ];
    const index = name ? name.length % colors.length : 0;
    return colors[index];
  };

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSelectedUser(null);
        setShowMessageModal(false);
        setSearchTerm("");
        setSidebarOpen(false);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  // Close modal on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setSelectedUser(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Render message modal
  const renderMessageModal = () => (
    <div className="message-modal-overlay" onClick={(e) => {
      if (e.target === e.currentTarget) {
        closeMessageModal();
      }
    }}>
      <div className="message-modal" ref={messageModalRef}>
        <div className="message-modal-header">
          <div className="message-user-info">
            <div 
              className="message-user-avatar"
              style={{ background: getAvatarColor(selectedMessageUser?.name || "") }}
            >
              {selectedMessageUser?.name?.charAt(0) || "U"}
            </div>
            <div>
              <h3>{selectedMessageUser?.name}</h3>
              <p className="message-user-status">
                <span className="status-dot"></span>
                Online
              </p>
            </div>
          </div>
          <button className="message-modal-close" onClick={closeMessageModal}>✕</button>
        </div>

        <div className="message-thread-messages" ref={messageThreadRef}>
          {currentMessageThread.length === 0 ? (
            <div className="no-messages">
              <div className="no-messages-icon">💬</div>
              <p>No messages yet</p>
              <p className="no-messages-sub">Send a message to start the conversation</p>
            </div>
          ) : (
            currentMessageThread.map((msg, index) => (
              <div 
                key={msg.id} 
                className={`message-bubble ${msg.isOwn ? 'own' : 'other'}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="message-text">{msg.text}</div>
                <div className="message-time">{formatTime(msg.createdAt)}</div>
              </div>
            ))
          )}
        </div>

        <div className="message-input-container">
          <textarea
            ref={messageInputRef}
            className="message-input"
            placeholder={`Message ${selectedMessageUser?.name}...`}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={handleMessageKeyPress}
            rows="3"
          />
          <button 
            className="message-send-btn"
            onClick={sendMessage}
            disabled={!messageText.trim()}
          >
            <span className="send-icon">📨</span>
            Send Message
          </button>
        </div>
      </div>
    </div>
  );

  // Render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case "explore":
        return renderIdeasFeed();
      case "following":
        return renderFollowingFeed();
      case "my-network":
        return renderMyNetwork();
      default:
        return renderIdeasFeed();
    }
  };

  // Render Ideas Feed
  const renderIdeasFeed = () => (
    <div className="feed-container">
      <div className="feed-header">
        <h2>
          <span className="header-icon">✨</span>
          Trending Ideas
        </h2>
        <p className="feed-subtitle">
          {filteredIdeas.length} {filteredIdeas.length === 1 ? "idea" : "ideas"} found
        </p>
      </div>

      <div className="ideas-feed">
        {filteredIdeas.length === 0 ? (
          <div className="empty-feed">
            <div className="empty-icon">💡</div>
            <h3>No ideas found</h3>
            <p>Try adjusting your search or filter criteria</p>
            <button className="explore-btn" onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}>
              Clear all filters
            </button>
          </div>
        ) : (
          filteredIdeas.map(idea => {
            const user = getUserById(idea.userId);
            return (
              <div key={idea.id} className="idea-card">
                <div className="idea-header">
                  <div 
                    className="idea-author-avatar"
                    style={{ background: getAvatarColor(user?.name || "") }}
                    onClick={() => setSelectedUser(user)}
                  >
                    {user?.name?.charAt(0) || "U"}
                  </div>
                  <div className="idea-author-info">
                    <div className="author-name-row">
                      <div 
                        className="author-name"
                        onClick={() => setSelectedUser(user)}
                      >
                        {user?.name}
                        {user?.verified && <span className="verified-badge">✓</span>}
                      </div>
                      <div className="author-username">{user?.username}</div>
                    </div>
                    <div className="idea-date">{formatDate(idea.createdAt)}</div>
                  </div>
                  <div className="idea-header-actions">
                    {user && !user.isFollowing && user.id !== 0 && (
                      <button 
                        className="follow-mini-btn"
                        onClick={() => toggleFollow(user.id)}
                      >
                        + Follow
                      </button>
                    )}
                    <button 
                      className="message-mini-btn"
                      onClick={() => openMessageModal(user)}
                      title={`Message ${user?.name}`}
                    >
                      💬
                    </button>
                  </div>
                </div>

                <div className="idea-content">
                  <h3>{idea.title}</h3>
                  <p>{idea.description}</p>
                  <div className="idea-tags">
                    {idea.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="tag"
                        onClick={() => setSearchTerm(tag)}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="idea-actions">
                  <button 
                    className={`action-btn like-btn ${idea.isLiked ? "active" : ""}`}
                    onClick={() => toggleLike(idea.id)}
                  >
                    <span className="action-icon">❤️</span>
                    <span>{idea.likes.toLocaleString()}</span>
                  </button>
                  <button 
                    className="action-btn comment-btn"
                    onClick={() => toggleComments(idea.id)}
                  >
                    <span className="action-icon">💬</span>
                    <span>{idea.comments.length.toLocaleString()}</span>
                  </button>
                  <button 
                    className="action-btn share-btn"
                    onClick={() => shareIdea(idea.id, idea.title)}
                  >
                    <span className="action-icon">🔄</span>
                    <span>{idea.shares.toLocaleString()}</span>
                  </button>
                </div>

                {expandedComments[idea.id] && (
                  <div className="idea-comment-section">
                    <div className="comments-list">
                      {idea.comments.length > 0 ? (
                        idea.comments.map(comment => (
                          <div key={comment.id} className="comment-item">
                            <div className="comment-avatar-small">
                              {getCommentUserName(comment.userId).charAt(0)}
                            </div>
                            <div className="comment-content">
                              <div className="comment-header">
                                <span className="comment-author">{getCommentUserName(comment.userId)}</span>
                                <span className="comment-time">{formatTime(comment.createdAt)}</span>
                              </div>
                              <p className="comment-text">{comment.text}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="no-comments">No comments yet. Be the first to comment!</div>
                      )}
                    </div>
                    
                    <div className="comment-input-wrapper">
                      <div className="comment-avatar">👤</div>
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentInputs[idea.id] || ""}
                        onChange={(e) => setCommentInputs(prev => ({ ...prev, [idea.id]: e.target.value }))}
                        onKeyPress={(e) => e.key === 'Enter' && addComment(idea.id)}
                        className="comment-input"
                      />
                      <button 
                        className="post-comment-btn"
                        onClick={() => addComment(idea.id)}
                        disabled={!commentInputs[idea.id]?.trim()}
                      >
                        Post
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  // Render Following Feed
  const renderFollowingFeed = () => (
    <div className="feed-container">
      <div className="feed-header">
        <h2>
          <span className="header-icon">👥</span>
          From People You Follow
        </h2>
        <p className="feed-subtitle">
          {filteredIdeas.length} {filteredIdeas.length === 1 ? "idea" : "ideas"} from people in your network
        </p>
      </div>

      {filteredIdeas.length === 0 ? (
        <div className="empty-feed">
          <div className="empty-icon">👋</div>
          <h3>No ideas from followed users</h3>
          <p>Follow more innovators to see their ideas here</p>
          <button className="explore-btn" onClick={() => setActiveTab("explore")}>
            Explore Innovators
          </button>
        </div>
      ) : (
        <div className="ideas-feed">
          {filteredIdeas.map(idea => {
            const user = getUserById(idea.userId);
            return (
              <div key={idea.id} className="idea-card">
                <div className="idea-header">
                  <div 
                    className="idea-author-avatar"
                    style={{ background: getAvatarColor(user?.name || "") }}
                    onClick={() => setSelectedUser(user)}
                  >
                    {user?.name?.charAt(0) || "U"}
                  </div>
                  <div className="idea-author-info">
                    <div className="author-name-row">
                      <div 
                        className="author-name"
                        onClick={() => setSelectedUser(user)}
                      >
                        {user?.name}
                        {user?.verified && <span className="verified-badge">✓</span>}
                      </div>
                      <div className="author-username">{user?.username}</div>
                    </div>
                    <div className="idea-date">{formatDate(idea.createdAt)}</div>
                  </div>
                  <button 
                    className="message-mini-btn"
                    onClick={() => openMessageModal(user)}
                    title={`Message ${user?.name}`}
                  >
                    💬
                  </button>
                </div>

                <div className="idea-content">
                  <h3>{idea.title}</h3>
                  <p>{idea.description}</p>
                  <div className="idea-tags">
                    {idea.tags.map(tag => (
                      <span key={tag} className="tag">#{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="idea-actions">
                  <button 
                    className={`action-btn like-btn ${idea.isLiked ? "active" : ""}`}
                    onClick={() => toggleLike(idea.id)}
                  >
                    <span className="action-icon">❤️</span>
                    <span>{idea.likes.toLocaleString()}</span>
                  </button>
                  <button 
                    className="action-btn comment-btn"
                    onClick={() => toggleComments(idea.id)}
                  >
                    <span className="action-icon">💬</span>
                    <span>{idea.comments.length.toLocaleString()}</span>
                  </button>
                  <button 
                    className="action-btn share-btn"
                    onClick={() => shareIdea(idea.id, idea.title)}
                  >
                    <span className="action-icon">🔄</span>
                    <span>{idea.shares.toLocaleString()}</span>
                  </button>
                </div>

                {expandedComments[idea.id] && (
                  <div className="idea-comment-section">
                    <div className="comments-list">
                      {idea.comments.map(comment => (
                        <div key={comment.id} className="comment-item">
                          <div className="comment-avatar-small">
                            {getCommentUserName(comment.userId).charAt(0)}
                          </div>
                          <div className="comment-content">
                            <div className="comment-header">
                              <span className="comment-author">{getCommentUserName(comment.userId)}</span>
                              <span className="comment-time">{formatTime(comment.createdAt)}</span>
                            </div>
                            <p className="comment-text">{comment.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="comment-input-wrapper">
                      <div className="comment-avatar">👤</div>
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentInputs[idea.id] || ""}
                        onChange={(e) => setCommentInputs(prev => ({ ...prev, [idea.id]: e.target.value }))}
                        onKeyPress={(e) => e.key === 'Enter' && addComment(idea.id)}
                        className="comment-input"
                      />
                      <button 
                        className="post-comment-btn"
                        onClick={() => addComment(idea.id)}
                        disabled={!commentInputs[idea.id]?.trim()}
                      >
                        Post
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // Render My Network
  const renderMyNetwork = () => (
    <div className="feed-container">
      <div className="feed-header">
        <h2>
          <span className="header-icon">🤝</span>
          My Network
        </h2>
        <p className="feed-subtitle">
          Discover opportunities, events, and resources from your network
        </p>
      </div>

      <div className="network-feed">
        {filteredNetworkPosts.length === 0 ? (
          <div className="empty-feed">
            <div className="empty-icon">🔍</div>
            <h3>No network posts found</h3>
            <p>Try different search terms</p>
          </div>
        ) : (
          filteredNetworkPosts.map(post => (
            <div key={post.id} className="network-card">
              <div className="network-card-header">
                <div className="network-type-badge">
                  {post.type === 'collaboration' && '🤝 Collaboration'}
                  {post.type === 'event' && '🎉 Event'}
                  {post.type === 'job' && '💼 Job Opportunity'}
                  {post.type === 'resource' && '📚 Free Resource'}
                </div>
                <div className="network-posted-by">
                  Posted by {post.postedBy} • {formatDate(post.postedAt)}
                </div>
              </div>
              
              <div className="network-card-content">
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <div className="network-tags">
                  {post.tags.map(tag => (
                    <span key={tag} className="tag">#{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="network-card-footer">
                <div className="network-stats">
                  {post.type === 'collaboration' && (
                    <span>🤝 {post.interested} interested</span>
                  )}
                  {post.type === 'event' && (
                    <span>🎉 {post.attendees} attending</span>
                  )}
                  {post.type === 'job' && (
                    <span>📄 {post.applicants} applicants</span>
                  )}
                  {post.type === 'resource' && (
                    <span>📥 {post.downloads} downloads</span>
                  )}
                </div>
                <button 
                  className={`network-interest-btn ${interestedEvents[post.id] ? 'interested' : ''}`}
                  onClick={() => handleInterest(post.id, post.type)}
                >
                  {interestedEvents[post.id] ? '✓ Interested' : 'Show Interest →'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="network-stats-grid">
        <div className="network-stat-card">
          <div className="network-stat-icon">👥</div>
          <div className="network-stat-info">
            <div className="network-stat-value">{users.filter(u => u.isFollowing).length}</div>
            <div className="network-stat-label">Following</div>
          </div>
        </div>
        <div className="network-stat-card">
          <div className="network-stat-icon">💡</div>
          <div className="network-stat-info">
            <div className="network-stat-value">{ideas.reduce((sum, idea) => sum + idea.comments.length, 0)}</div>
            <div className="network-stat-label">Total Comments</div>
          </div>
        </div>
        <div className="network-stat-card">
          <div className="network-stat-icon">❤️</div>
          <div className="network-stat-info">
            <div className="network-stat-value">{ideas.reduce((sum, idea) => sum + idea.likes, 0).toLocaleString()}</div>
            <div className="network-stat-label">Total Likes</div>
          </div>
        </div>
        <div className="network-stat-card">
          <div className="network-stat-icon">🚀</div>
          <div className="network-stat-info">
            <div className="network-stat-value">{myNetworkPosts.length}</div>
            <div className="network-stat-label">Opportunities</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="social-hub">
      {/* Navbar */}
      <Navbar />

      {/* Toast Notification */}
      {showToast && (
        <div className={`toast toast-${showToast.type}`}>
          <span className="toast-icon">
            {showToast.type === "success" ? "✓" : showToast.type === "info" ? "ℹ" : "⚠"}
          </span>
          <span>{showToast.message}</span>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && renderMessageModal()}

      {/* Animated Background */}
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* SIDEBAR */}
      <div ref={sidebarRef} className={`social-sidebar ${sidebarOpen ? "show" : ""}`}>
        <div className="social-sidebar-header">
          <div className="social-logo">🌐</div>
          {sidebarOpen && <h2>Social Hub</h2>}
        </div>

        <ul className="social-sidebar-menu">
          <li 
            className={activeTab === "explore" ? "active" : ""}
            onClick={() => { setActiveTab("explore"); setSidebarOpen(false); }}
            title="Explore"
          >
            <span className="menu-icon">🌟</span>
            {sidebarOpen && <span className="menu-text">Explore</span>}
          </li>
          
          <li 
            className={activeTab === "following" ? "active" : ""}
            onClick={() => { setActiveTab("following"); setSidebarOpen(false); }}
            title="Following"
          >
            <span className="menu-icon">👥</span>
            {sidebarOpen && <span className="menu-text">Following</span>}
            {sidebarOpen && (
              <span className="menu-badge">{users.filter(u => u.isFollowing).length}</span>
            )}
          </li>
          
          <li 
            className={activeTab === "my-network" ? "active" : ""}
            onClick={() => { setActiveTab("my-network"); setSidebarOpen(false); }}
            title="My Network"
          >
            <span className="menu-icon">🤝</span>
            {sidebarOpen && <span className="menu-text">My Network</span>}
          </li>
        </ul>

        <div className="social-sidebar-divider"></div>

        <ul className="social-sidebar-menu">
          <li onClick={() => { navigate("/home"); setSidebarOpen(false); }} title="Home">
            <span className="menu-icon">🏠</span>
            {sidebarOpen && <span className="menu-text">Home</span>}
          </li>
          <li onClick={() => { navigate("/myideas"); setSidebarOpen(false); }} title="My Ideas">
            <span className="menu-icon">💡</span>
            {sidebarOpen && <span className="menu-text">My Ideas</span>}
          </li>
          <li onClick={() => { navigate("/bookmark"); setSidebarOpen(false); }} title="Bookmarks">
            <span className="menu-icon">🔖</span>
            {sidebarOpen && <span className="menu-text">Bookmarks</span>}
          </li>
          <li onClick={() => { navigate("/profile"); setSidebarOpen(false); }} title="Profile">
            <span className="menu-icon">👤</span>
            {sidebarOpen && <span className="menu-text">Profile</span>}
          </li>
        </ul>

        {sidebarOpen && (
          <div className="social-sidebar-footer">
            <div className="sidebar-stats">
              <div className="sidebar-stat">
                <span className="stat-value">{users.length}</span>
                <span className="stat-label">Innovators</span>
              </div>
              <div className="sidebar-stat">
                <span className="stat-value">{ideas.length}</span>
                <span className="stat-label">Ideas</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* OVERLAY */}
      {sidebarOpen && <div className="social-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Menu Button for Mobile */}
      <button className="social-menu-btn" onClick={() => setSidebarOpen(true)}>
        ☰
      </button>

      {/* Header */}
      <header className="hub-header">
        <div className="header-content">
          <div className="logo-section">
            <h1>
              <span className="logo-icon">🌐</span>
              Social Innovation Hub
            </h1>
            <p className="tagline">Connect with innovators, share ideas, build the future</p>
          </div>
          <div className="header-stats">
            <div className="stat-bubble">
              <span className="stat-value">{users.length}</span>
              <span className="stat-label">Innovators</span>
            </div>
            <div className="stat-bubble">
              <span className="stat-value">{ideas.length}</span>
              <span className="stat-label">Ideas</span>
            </div>
            <div className="stat-bubble">
              <span className="stat-value">{notificationCount}</span>
              <span className="stat-label">Notifications</span>
            </div>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search users, ideas, tags, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm("")}>
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Tabs (Mobile) */}
      <div className="mobile-tabs">
        <button 
          className={`mobile-tab-btn ${activeTab === "explore" ? "active" : ""}`}
          onClick={() => setActiveTab("explore")}
        >
          🌟 Explore
        </button>
        <button 
          className={`mobile-tab-btn ${activeTab === "following" ? "active" : ""}`}
          onClick={() => setActiveTab("following")}
        >
          👥 Following ({users.filter(u => u.isFollowing).length})
        </button>
        <button 
          className={`mobile-tab-btn ${activeTab === "my-network" ? "active" : ""}`}
          onClick={() => setActiveTab("my-network")}
        >
          🤝 Network
        </button>
      </div>

      <div className="main-content">
        {/* Sidebar Left - Categories & Filters (Desktop) */}
        <aside className="sidebar-left desktop-only">
          <div className="top-users-card">
            <h3>
              <span>🏆</span>
              Top Innovators
            </h3>
            <div className="top-users-list">
              {filteredUsers.slice(0, 5).map((user, index) => (
                <div key={user.id} className="top-user-item">
                  <div className="rank">{index + 1}</div>
                  <div 
                    className="user-avatar-small"
                    style={{ background: getAvatarColor(user.name) }}
                    onClick={() => setSelectedUser(user)}
                  >
                    {user.name.charAt(0)}
                  </div>
                  <div className="user-info-small" onClick={() => setSelectedUser(user)}>
                    <div className="user-name-small">{user.name}</div>
                    <div className="user-stats-small">
                      {user.followers.toLocaleString()} followers
                    </div>
                  </div>
                  <div className="top-user-actions">
                    <button 
                      className={`mini-follow-btn ${user.isFollowing ? "following" : ""}`}
                      onClick={() => toggleFollow(user.id)}
                    >
                      {user.isFollowing ? "✓" : "+"}
                    </button>
                    <button 
                      className="mini-message-btn"
                      onClick={() => openMessageModal(user)}
                      title={`Message ${user.name}`}
                    >
                      💬
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {activeTab !== "my-network" && (
            <>
              <div className="categories-card">
                <h3>
                  <span>📂</span>
                  Categories
                </h3>
                <div className="categories-list">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-chip ${selectedCategory === category ? "active" : ""}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                      {category !== "All" && (
                        <span className="category-count">
                          {ideas.filter(i => i.category === category).length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sort-card">
                <h3>
                  <span>⚡</span>
                  Sort Ideas
                </h3>
                <div className="sort-options">
                  <button 
                    className={`sort-option ${sortBy === "recent" ? "active" : ""}`}
                    onClick={() => setSortBy("recent")}
                  >
                    Latest
                  </button>
                  <button 
                    className={`sort-option ${sortBy === "popular" ? "active" : ""}`}
                    onClick={() => setSortBy("popular")}
                  >
                    Most Liked
                  </button>
                  <button 
                    className={`sort-option ${sortBy === "most-commented" ? "active" : ""}`}
                    onClick={() => setSortBy("most-commented")}
                  >
                    Most Discussed
                  </button>
                </div>
              </div>
            </>
          )}
        </aside>

        {/* Main Content */}
        {renderContent()}

        {/* Right Sidebar (Desktop) */}
        <aside className="sidebar-right desktop-only">
          <div className="suggestions-card">
            <h3>
              <span>👥</span>
              Suggested to Follow
            </h3>
            <div className="suggestions-list">
              {users
                .filter(user => !user.isFollowing && user.id !== 0)
                .slice(0, 4)
                .map(user => (
                  <div key={user.id} className="suggestion-item">
                    <div 
                      className="suggestion-avatar"
                      style={{ background: getAvatarColor(user.name) }}
                      onClick={() => setSelectedUser(user)}
                    >
                      {user.name.charAt(0)}
                    </div>
                    <div className="suggestion-info" onClick={() => setSelectedUser(user)}>
                      <div className="suggestion-name">{user.name}</div>
                      <div className="suggestion-bio">{user.bio.slice(0, 40)}...</div>
                    </div>
                    <div className="suggestion-actions">
                      <button 
                        className="follow-btn"
                        onClick={() => toggleFollow(user.id)}
                      >
                        Follow
                      </button>
                      <button 
                        className="message-btn"
                        onClick={() => openMessageModal(user)}
                        title={`Message ${user.name}`}
                      >
                        💬
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="trending-card">
            <h3>
              <span>🔥</span>
              Trending Tags
            </h3>
            <div className="trending-tags">
              {Array.from(new Set(ideas.flatMap(idea => idea.tags)))
                .slice(0, 8)
                .map(tag => (
                  <button 
                    key={tag} 
                    className="trending-tag"
                    onClick={() => setSearchTerm(tag)}
                  >
                    #{tag}
                  </button>
                ))}
            </div>
          </div>

          <div className="activity-card">
            <h3>
              <span>📊</span>
              Quick Stats
            </h3>
            <div className="activity-stats">
              <div className="activity-stat">
                <span className="stat-label">Total Likes</span>
                <span className="stat-number">
                  {ideas.reduce((sum, idea) => sum + idea.likes, 0).toLocaleString()}
                </span>
              </div>
              <div className="activity-stat">
                <span className="stat-label">Total Comments</span>
                <span className="stat-number">
                  {ideas.reduce((sum, idea) => sum + idea.comments.length, 0).toLocaleString()}
                </span>
              </div>
              <div className="activity-stat">
                <span className="stat-label">Active Users</span>
                <span className="stat-number">
                  {users.filter(u => u.ideas > 10).length}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* User Profile Modal */}
      {selectedUser && (
        <div className="modal-overlay">
          <div className="user-modal" ref={modalRef}>
            <button className="modal-close" onClick={() => setSelectedUser(null)}>✕</button>
            <div className="modal-header">
              <div 
                className="modal-avatar"
                style={{ background: getAvatarColor(selectedUser.name) }}
              >
                {selectedUser.name.charAt(0)}
              </div>
              <div className="modal-header-info">
                <div className="modal-name">
                  {selectedUser.name}
                  {selectedUser.verified && <span className="verified-badge">✓</span>}
                </div>
                <div className="modal-username">{selectedUser.username}</div>
                <div className="modal-location">
                  📍 {selectedUser.location}
                </div>
              </div>
              <div className="modal-header-actions">
                <button 
                  className={`modal-follow-btn ${selectedUser.isFollowing ? "following" : ""}`}
                  onClick={() => toggleFollow(selectedUser.id)}
                >
                  {selectedUser.isFollowing ? "Following ✓" : "Follow +"}
                </button>
                <button 
                  className="modal-message-btn"
                  onClick={() => {
                    setSelectedUser(null);
                    openMessageModal(selectedUser);
                  }}
                >
                  💬 Message
                </button>
              </div>
            </div>
            
            <div className="modal-bio">
              <p>{selectedUser.bio}</p>
            </div>

            <div className="modal-stats">
              <div className="stat-item">
                <div className="stat-value">{selectedUser.followers.toLocaleString()}</div>
                <div className="stat-label">Followers</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{selectedUser.following.toLocaleString()}</div>
                <div className="stat-label">Following</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{selectedUser.ideas}</div>
                <div className="stat-label">Ideas</div>
              </div>
            </div>

            <div className="modal-skills">
              <h4>Skills & Expertise</h4>
              <div className="skills-list">
                {selectedUser.skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="modal-ideas">
              <h4>Recent Ideas</h4>
              {ideas
                .filter(idea => idea.userId === selectedUser.id)
                .slice(0, 2)
                .map(idea => (
                  <div key={idea.id} className="modal-idea">
                    <div className="modal-idea-title">{idea.title}</div>
                    <div className="modal-idea-stats">
                      ❤️ {idea.likes} 💬 {idea.comments.length}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialHub;