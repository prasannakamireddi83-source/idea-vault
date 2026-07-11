// src/pages/PostIdeaPage.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import "./PostIdea.css";

const PostIdeaPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    tagline: "",
    description: "",
    problem: "",
    solution: "",
    category: "",
    targetMarket: "",
    tags: [],
    visibility: "public",
  });

  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [charCount, setCharCount] = useState({
    description: 0,
    problem: 0,
    solution: 0,
  });

  // Load existing ideas from localStorage on mount
  const [existingIdeas, setExistingIdeas] = useState([]);

  useEffect(() => {
    const storedIdeas = localStorage.getItem("userIdeas");
    if (storedIdeas) {
      try {
        setExistingIdeas(JSON.parse(storedIdeas));
      } catch (e) {
        setExistingIdeas([]);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Update character count
    if (name === "description" || name === "problem" || name === "solution") {
      setCharCount({ ...charCount, [name]: value.length });
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      if (form.tags.length < 8) {
        const trimmedTag = tagInput.trim();
        if (!form.tags.includes(trimmedTag)) {
          setForm({ ...form, tags: [...form.tags, trimmedTag] });
          setTagInput("");
          if (errors.tags) {
            setErrors({ ...errors, tags: "" });
          }
        } else {
          setErrors({ ...errors, tags: "Tag already exists" });
          setTimeout(() => setErrors({ ...errors, tags: "" }), 3000);
        }
      } else {
        setErrors({ ...errors, tags: "Maximum 8 tags allowed" });
        setTimeout(() => setErrors({ ...errors, tags: "" }), 3000);
      }
    }
  };

  const removeTag = (index) => {
    setForm({ ...form, tags: form.tags.filter((_, i) => i !== index) });
  };

  const validate = () => {
    let newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    else if (form.title.length < 5) newErrors.title = "Title must be at least 5 characters";
    else if (form.title.length > 100) newErrors.title = "Title must be less than 100 characters";
    
    if (!form.tagline.trim()) newErrors.tagline = "Tagline is required";
    else if (form.tagline.length < 10) newErrors.tagline = "Tagline must be at least 10 characters";
    
    if (!form.description.trim()) newErrors.description = "Description is required";
    else if (form.description.length < 50) newErrors.description = "Description must be at least 50 characters";
    
    if (!form.problem.trim()) newErrors.problem = "Problem statement is required";
    else if (form.problem.length < 30) newErrors.problem = "Problem must be at least 30 characters";
    
    if (!form.solution.trim()) newErrors.solution = "Solution is required";
    else if (form.solution.length < 30) newErrors.solution = "Solution must be at least 30 characters";
    
    if (!form.category) newErrors.category = "Please select a category";
    if (form.tags.length === 0) newErrors.tags = "Add at least one tag";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const saveIdeaToLocalStorage = useCallback((newIdea) => {
    // Get existing ideas from localStorage
    const storedIdeas = localStorage.getItem("userIdeas");
    let ideas = [];
    
    if (storedIdeas) {
      try {
        ideas = JSON.parse(storedIdeas);
      } catch (e) {
        ideas = [];
      }
    }
    
    // Add new idea to the beginning of the array
    ideas.unshift(newIdea);
    
    // Save back to localStorage
    localStorage.setItem("userIdeas", JSON.stringify(ideas));
    
    // Also save to sessionStorage for immediate access
    sessionStorage.setItem("lastPostedIdea", JSON.stringify(newIdea));
  }, []);

  const handleSubmit = () => {
    if (!validate()) {
      // Scroll to first error
      const firstError = document.querySelector('.input-group .error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    // Create new idea object
    const newIdea = {
      id: Date.now(),
      title: form.title,
      tagline: form.tagline,
      description: form.description,
      problem: form.problem,
      solution: form.solution,
      category: form.category,
      targetMarket: form.targetMarket || "General Audience",
      tags: form.tags,
      visibility: form.visibility,
      status: "Draft",
      likes: 0,
      comments: [],
      shares: 0,
      views: 0,
      progress: 10,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      author: "Prasanna Kamireddi",
      authorUsername: "@prasanna_k",
      authorVerified: true,
      date: new Date().toISOString().split('T')[0]
    };

    // Simulate API call
    setTimeout(() => {
      // Save to localStorage
      saveIdeaToLocalStorage(newIdea);
      
      // Dispatch custom event for real-time update
      const event = new CustomEvent('ideaPosted', { detail: newIdea });
      window.dispatchEvent(event);
      
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Reset form
      setForm({
        title: "",
        tagline: "",
        description: "",
        problem: "",
        solution: "",
        category: "",
        targetMarket: "",
        tags: [],
        visibility: "public",
      });
      setTagInput("");
      setCharCount({ description: 0, problem: 0, solution: 0 });
      
      // Redirect after success
      setTimeout(() => {
        navigate("/myideas");
      }, 2000);
    }, 1500);
  };

  const handleSaveDraft = () => {
    if (!form.title.trim()) {
      setErrors({ ...errors, title: "Title required to save draft" });
      setTimeout(() => setErrors({ ...errors, title: "" }), 3000);
      return;
    }

    const draftIdea = {
      id: Date.now(),
      title: form.title,
      tagline: form.tagline,
      description: form.description,
      problem: form.problem,
      solution: form.solution,
      category: form.category || "Uncategorized",
      targetMarket: form.targetMarket || "General Audience",
      tags: form.tags,
      visibility: form.visibility,
      status: "Draft",
      likes: 0,
      comments: [],
      shares: 0,
      views: 0,
      progress: 5,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      author: "Prasanna Kamireddi",
      authorUsername: "@prasanna_k",
      authorVerified: true,
      isDraft: true,
      date: new Date().toISOString().split('T')[0]
    };

    saveIdeaToLocalStorage(draftIdea);
    
    // Dispatch event for draft
    const event = new CustomEvent('ideaPosted', { detail: draftIdea });
    window.dispatchEvent(event);
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate("/myideas");
    }, 1500);
  };

  const getCharColor = (length, min, max) => {
    if (length < min) return "#ef4444";
    if (length > max) return "#f59e0b";
    return "#10b981";
  };

  const getCharMessage = (length, min, max) => {
    if (length === 0) return "Enter your text";
    if (length < min) return `Need ${min - length} more characters`;
    if (length > max) return `Exceeds ${max} characters`;
    return "Good length!";
  };

  return (
    <div className="post-idea-page">
      {/* Navbar */}
      <Navbar />

      {/* Animated Background */}
      <div className="post-bg">
        <div className="post-orb orb-1"></div>
        <div className="post-orb orb-2"></div>
        <div className="post-orb orb-3"></div>
      </div>

      <div className="post-container">
        <div className="post-header">
          <div className="header-badge">
            <span className="pulse-dot"></span>
            Share Your Vision
          </div>
          <h1>Post Your Idea</h1>
          <p className="post-subtitle">Share your vision with the world and get feedback from innovators</p>
        </div>

        {showSuccess && (
          <div className="success-message">
            <div className="success-icon">✅</div>
            <div className="success-content">
              <h3>Success!</h3>
              <p>Your idea has been posted successfully! Redirecting to My Ideas...</p>
            </div>
          </div>
        )}

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-grid">
            {/* Basic Information Card */}
            <div className="post-card">
              <div className="post-card-icon">📝</div>
              <h2>Basic Information</h2>
              <div className="input-group">
                <label>
                  Idea Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g., AI-Powered Code Review Assistant"
                  value={form.title}
                  onChange={handleChange}
                  className={errors.title ? "error" : ""}
                  maxLength="100"
                />
                <div className="input-hint">
                  <span>{form.title.length}/100 characters</span>
                  {errors.title && <span className="error-text">{errors.title}</span>}
                </div>
              </div>

              <div className="input-group">
                <label>
                  Tagline <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="tagline"
                  placeholder="A catchy one-liner that captures your idea"
                  value={form.tagline}
                  onChange={handleChange}
                  className={errors.tagline ? "error" : ""}
                  maxLength="80"
                />
                <div className="input-hint">
                  <span>{form.tagline.length}/80 characters</span>
                  {errors.tagline && <span className="error-text">{errors.tagline}</span>}
                </div>
              </div>
            </div>

            {/* Problem & Solution Card */}
            <div className="post-card">
              <div className="post-card-icon">🎯</div>
              <h2>Problem & Solution</h2>
              
              <div className="input-group">
                <label>
                  Problem Statement <span className="required">*</span>
                </label>
                <textarea
                  name="problem"
                  placeholder="What painful problem are you solving?"
                  rows="4"
                  value={form.problem}
                  onChange={handleChange}
                  className={errors.problem ? "error" : ""}
                  maxLength="500"
                />
                <div className="input-hint">
                  <span style={{ color: getCharColor(form.problem.length, 30, 500) }}>
                    {form.problem.length}/500 characters - {getCharMessage(form.problem.length, 30, 500)}
                  </span>
                  {errors.problem && <span className="error-text">{errors.problem}</span>}
                </div>
              </div>

              <div className="input-group">
                <label>
                  Your Solution <span className="required">*</span>
                </label>
                <textarea
                  name="solution"
                  placeholder="How do you solve this problem uniquely?"
                  rows="4"
                  value={form.solution}
                  onChange={handleChange}
                  className={errors.solution ? "error" : ""}
                  maxLength="500"
                />
                <div className="input-hint">
                  <span style={{ color: getCharColor(form.solution.length, 30, 500) }}>
                    {form.solution.length}/500 characters - {getCharMessage(form.solution.length, 30, 500)}
                  </span>
                  {errors.solution && <span className="error-text">{errors.solution}</span>}
                </div>
              </div>
            </div>

            {/* Detailed Description Card */}
            <div className="post-card full-width">
              <div className="post-card-icon">📖</div>
              <h2>Detailed Description</h2>
              <div className="input-group">
                <textarea
                  name="description"
                  placeholder="Tell us everything about your idea - how it works, features, benefits, etc."
                  rows="8"
                  value={form.description}
                  onChange={handleChange}
                  className={errors.description ? "error" : ""}
                  maxLength="2000"
                />
                <div className="input-hint">
                  <span style={{ color: getCharColor(form.description.length, 50, 2000) }}>
                    {form.description.length}/2000 characters - {getCharMessage(form.description.length, 50, 2000)}
                  </span>
                  {errors.description && <span className="error-text">{errors.description}</span>}
                </div>
              </div>
            </div>

            {/* Category & Audience Card */}
            <div className="post-card">
              <div className="post-card-icon">🏷️</div>
              <h2>Category & Audience</h2>
              
              <div className="input-group">
                <label>
                  Category <span className="required">*</span>
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={errors.category ? "error" : ""}
                >
                  <option value="">Choose Category</option>
                  <option value="AI & ML">🤖 AI & Machine Learning</option>
                  <option value="SaaS">☁️ SaaS</option>
                  <option value="Fintech">💰 Fintech</option>
                  <option value="HealthTech">🏥 HealthTech</option>
                  <option value="Sustainability">🌱 Sustainability</option>
                  <option value="Consumer Tech">📱 Consumer Tech</option>
                  <option value="EdTech">📚 EdTech</option>
                  <option value="Web3">🔗 Web3</option>
                  <option value="Productivity">⚡ Productivity</option>
                  <option value="General">🌟 General</option>
                </select>
                {errors.category && <span className="error-text">{errors.category}</span>}
              </div>

              <div className="input-group">
                <label>Target Audience</label>
                <input
                  type="text"
                  name="targetMarket"
                  placeholder="e.g., Small business owners, Students, Developers"
                  value={form.targetMarket}
                  onChange={handleChange}
                />
                <div className="input-hint">
                  Who will benefit most from your idea?
                </div>
              </div>
            </div>

            {/* Tags Card */}
            <div className="post-card">
              <div className="post-card-icon">🔖</div>
              <h2>Tags <span className="small">(Max 8)</span></h2>
              <div className="tags-container">
                <div className="tags-wrapper">
                  {form.tags.map((tag, i) => (
                    <div key={i} className="tag-chip">
                      #{tag}
                      <button type="button" onClick={() => removeTag(i)}>×</button>
                    </div>
                  ))}
                  <input
                    type="text"
                    placeholder={form.tags.length >= 8 ? "Max tags reached" : "Press Enter to add tag"}
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={addTag}
                    disabled={form.tags.length >= 8}
                    className={form.tags.length >= 8 ? "disabled" : ""}
                  />
                </div>
              </div>
              {errors.tags && <p className="error-text">{errors.tags}</p>}
              <div className="input-hint">
                {form.tags.length}/8 tags added - Add relevant tags to help others discover your idea
              </div>
            </div>
          </div>

          <div className="post-actions">
            <div className="visibility-control">
              <label>Visibility</label>
              <select name="visibility" value={form.visibility} onChange={handleChange}>
                <option value="public">🌍 Public (Everyone can see)</option>
                <option value="private">🔒 Private (Only you can see)</option>
              </select>
            </div>

            <div className="action-buttons">
              <button 
                type="button" 
                className="draft-btn" 
                onClick={handleSaveDraft}
                disabled={isSubmitting}
              >
                💾 Save as Draft
              </button>
              <button 
                type="button" 
                className="submit-btn" 
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Publishing...
                  </>
                ) : (
                  "🚀 Publish Idea to Vault"
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Tips Section */}
        <div className="tips-section">
          <h3>💡 Tips for a Great Idea Post</h3>
          <div className="tips-grid">
            <div className="tip">
              <span className="tip-icon">📝</span>
              <div>
                <h4>Be Clear</h4>
                <p>Be clear and specific about what your idea does</p>
              </div>
            </div>
            <div className="tip">
              <span className="tip-icon">🎯</span>
              <div>
                <h4>Focus on the Problem</h4>
                <p>Clearly define the problem you're solving</p>
              </div>
            </div>
            <div className="tip">
              <span className="tip-icon">💪</span>
              <div>
                <h4>Highlight Uniqueness</h4>
                <p>Explain what makes your solution unique</p>
              </div>
            </div>
            <div className="tip">
              <span className="tip-icon">👥</span>
              <div>
                <h4>Define Audience</h4>
                <p>Be specific about who your target audience is</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostIdeaPage;