// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Mobile Menu Management
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.getElementById('mobile-menu-icon');
    
    if (mobileNav) {
        mobileNav.classList.toggle('active');
        
        if (menuIcon) {
            menuIcon.className = mobileNav.classList.contains('active') 
                ? 'fas fa-times' 
                : 'fas fa-bars';
        }
    }
}

// Blog Posts Management
function displayPosts(postsToDisplay, containerId) {
    const blogGrid = document.getElementById(containerId);
    if (!blogGrid) return;

    blogGrid.innerHTML = '';
    
    postsToDisplay.forEach(post => {
        const postElement = createBlogCard(post);
        blogGrid.appendChild(postElement);
    });
}

function createBlogCard(post) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    
    const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // FIX START: Get the latest comment count from localStorage for the blog card
    const localComments = JSON.parse(localStorage.getItem('comments_' + post.id));
    const finalCommentCount = localComments ? localComments.length : post.comments.length;
    // FIX END
    
    card.innerHTML = `
        <div class="blog-image">
            <img src="${post.image1}" alt="${post.title}">
            <div class="blog-category">${post.category}</div>
        </div>
        <div class="blog-content">
            <h3 class="blog-title">${post.title}</h3>
            <p class="blog-excerpt">${post.content1}</p>
            <div class="blog-meta">
                <div class="blog-meta-item">
                    <i class="fas fa-book"></i>
                    <span>${post.name1}</span>
                    
                    <i class="fas fa-camera"></i>
                    <span>${post.name3}</span>
                </div>
                <div class="blog-meta-item">
                    <i class="fas fa-calendar"></i>
                    <span>${formattedDate}</span>
                </div>
            </div>
            <div class="blog-footer">
                <div class="blog-comments">
                    <i class="fas fa-comment"></i>
                    <span>${finalCommentCount} comments</span>
                </div>
                <a href="blog-post.html?id=${post.id}" class="read-more-btn">
                    Read More
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `;
    
    return card;
}

// Blog Post Page Management
function loadBlogPost() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    
    const post = allPosts.find(p => p.id === postId);
    if (!post) {
        const postContent = document.getElementById('blogPostContent');
        if(postContent) {
            postContent.innerHTML = '<h1>Post not found.</h1><p>The requested post could not be found. It may have been moved or deleted.</p>';
        }
        return;
    }
    
    const postContent = document.getElementById('blogPostContent');
    if (!postContent) return;
    
    const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    postContent.innerHTML = `
        <img src="${post.image1}" alt="${post.title}" class="post-image">
        <div class="post-header">
            <span class="post-category">${post.category}</span>
            <h1 class="post-title">${post.title}</h1>
            <div class="post-meta">
                <div class="post-meta-item">
                    <i class="fas fa-book"></i>
                    <span>${post.name1}</span>
                    <i class="fas fa-file-code"></i>
                    <span>${post.name2}</span>
                    <i class="fas fa-camera"></i>
                    <span>${post.name3}</span>
                </div>
                <div class="post-meta-item">
                    <i class="fas fa-calendar"></i>
                    <span>${formattedDate}</span>
                </div>
                <div class="post-meta-item">
                    <i class="fas fa-comment"></i>
                    <span>${post.comments.length} comments</span>
                </div>
            </div>
        </div>
        <div class="post-content">
          <div class="divider">
        <img src="${post.image2}" alt="${post.title}" class="post-image">
        </div>
            <p class="post-text">${post.content1}</p>
            <p class="post-text">${post.content2}</p>
            <br>
            
            <p class="post-text">Written By - ${post.name1}</p>
            <p class="post-text">Website Created By - ${post.name2}</p>
            <p class="post-text">Photographed By - ${post.name3}</p><br>
            <img src="${post.image3}" alt="${post.title}" class="post-image">
            <img src="${post.image4}" alt="${post.title}" class="post-image">
            <img src="${post.image5}" alt="${post.title}" class="post-image">
        </div>
    `;
    
    // Load saved comments
    let savedComments = JSON.parse(localStorage.getItem('comments_' + postId));
    
    // FIX START: Initialize local storage with static comments if it's empty
    if (!savedComments) {
        savedComments = post.comments || [];
        // Save the initial comments to local storage so all future operations 
        // (add/delete) only modify local storage, keeping the data source unified.
        localStorage.setItem('comments_' + postId, JSON.stringify(savedComments));
    }
    // FIX END
    
    loadComments(savedComments, postId);
    updateCommentsCount(savedComments.length);
}

// === Load Comments ===
function loadComments(comments, postId) {
    const commentsList = document.getElementById('commentsList');
    commentsList.innerHTML = '';

    comments.forEach(comment => {
        const commentElement = createCommentElement(comment, postId);
        commentsList.appendChild(commentElement);
    });
}

// === Create Comment Element ===
function createCommentElement(comment, postId) {
    const div = document.createElement('div');
    div.className = 'comment-item';

    const formattedDate = new Date(comment.date).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    div.innerHTML = `
        <div class="comment-header">
            <div class="comment-avatar">${comment.author.charAt(0)}</div>
            <div class="comment-author">${comment.author}</div>
            <div class="comment-date">${formattedDate}</div>
            <i class="fas fa-trash delete-comment" title="Delete"></i>
        </div>
        <div class="comment-content">${comment.content}</div>
    `;

    div.querySelector('.delete-comment').addEventListener('click', () => {
        deleteComment(postId, comment.id);
    });

    return div;
}

// === Add Comment ===
function addComment(event) {
    event.preventDefault();

    const nameInput = document.getElementById('commenter-name');
    const textInput = document.getElementById('comment-text');
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (!nameInput.value.trim() || !textInput.value.trim()) {
        showNotification('Please fill in both fields.', 'error');
        return;
    }

    const newComment = {
        id: Date.now().toString(),
        author: nameInput.value.trim(),
        content: textInput.value.trim(),
        date: new Date().toISOString()
    };

    const savedComments = JSON.parse(localStorage.getItem('comments_' + postId)) || [];
    savedComments.push(newComment);
    localStorage.setItem('comments_' + postId, JSON.stringify(savedComments));

    const commentsList = document.getElementById('commentsList');
    commentsList.appendChild(createCommentElement(newComment, postId));
    // This line correctly updates the count on the blog-post page
    updateCommentsCount(savedComments.length);

    nameInput.value = '';
    textInput.value = '';
    showNotification('Comment added!', 'success');
}

// === Delete Comment ===
function deleteComment(postId, commentId) {
    const savedComments = JSON.parse(localStorage.getItem('comments_' + postId)) || [];
    const updated = savedComments.filter(c => c.id !== commentId);
    localStorage.setItem('comments_' + postId, JSON.stringify(updated));

    loadComments(updated, postId);
    updateCommentsCount(updated.length);
}

// === Comment Counter ===
function updateCommentsCount(count) {
    const counter = document.getElementById('commentsCount');
    if (counter) counter.textContent = count;
}

// === Notification ===
function showNotification(message, type = 'success') {
    const n = document.createElement('div');
    n.className = `notification ${type}`;
    n.textContent = message;
    n.style.cssText = `
        position:fixed;top:20px;right:20px;background:${type==='success'?'#10b981':'#ef4444'};
        color:white;padding:10px 15px;border-radius:6px;z-index:1000;
    `;
    document.body.appendChild(n);
    setTimeout(()=>n.remove(),2500);
}

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme?.();
});

// Notification System
function showNotification(message, type = 'success') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Newsletter Management
function setupNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterBtn = document.querySelector('.newsletter-btn');
    
    if (!newsletterForm || !newsletterInput || !newsletterBtn) return;
    
    newsletterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const email = newsletterInput.value.trim();
        if (!email) {
            showNotification('Please enter your email address.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        newsletterInput.value = '';
        showNotification('Thank you for subscribing to our newsletter!', 'success');
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth Scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animation on Scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.blog-card, .team-card, .work-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(2rem)';
        observer.observe(el);
    });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    
    const pagePath = window.location.pathname.split("/").pop();
    const blogGridEl = document.getElementById('blogGrid');

    // Debug info to help when running locally (open DevTools -> Console)
    try {
        console.log('[blog] pagePath=', pagePath, 'allPosts.length=', (window.allPosts || []).length, 'blogGridExists=', !!blogGridEl);
    } catch (e) {
        // ignore in environments where console isn't available
    }

    if (blogGridEl) {
        // Show all posts on index, home, or bare root
        if (pagePath === 'index.html' || pagePath === '' || pagePath === 'home.html') {
            displayPosts(allPosts, 'blogGrid');
        } else if (pagePath === 'visits.html') {
            const visitPosts = allPosts.filter(p => p.type === 'visit');
            displayPosts(visitPosts, 'blogGrid');
        } else if (pagePath === 'events.html') {
            const eventPosts = allPosts.filter(p => p.type === 'event');
            displayPosts(eventPosts, 'blogGrid');
        } else {
            // Fallback: if page isn't recognized, render all posts so grid isn't empty
            displayPosts(allPosts, 'blogGrid');
        }
    }
    
    if (document.getElementById('blogPostContent')) {
        loadBlogPost();
    }
    
    setupNewsletterForm();
    setupSmoothScrolling();
    setupScrollAnimations();
    
    document.querySelectorAll('.nav-link-mobile').forEach(link => {
        link.addEventListener('click', () => {
            const mobileNav = document.getElementById('mobileNav');
            const menuIcon = document.getElementById('mobile-menu-icon');
            
            if (mobileNav && mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                if (menuIcon) {
                    menuIcon.className = 'fas fa-bars';
                }
            }
        });
    });

    // Add CSS animations for notifications
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(notificationStyles);
});

// Note: The Swiper initialization was outside the DOMContentLoaded, which is fine, but it's generally safer inside.
// However, since it might be dependent on HTML structure present at parse time, we'll leave it as is.
var TrandingSlider = new Swiper('.tranding-slider', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: 'auto',
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 100,
    modifier: 2.5,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  }
});