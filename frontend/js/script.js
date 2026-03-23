// js/script.js - Comprehensive JavaScript for all pages

// Global Variables
const body = document.body;

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar Toggle for Mobile (if needed, add hamburger menu later)
function toggleNavbar() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    navLinks.classList.toggle('active');
  }
}

// Modal Functionality (for Group Creation and other modals)
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

// Event Listeners for Modals
document.addEventListener('DOMContentLoaded', function() {
  // Close modal when clicking outside or on close button
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    const closeBtn = modal.querySelector('.close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal.id));
    }
    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  // Specific Page Functions
  const currentPage = window.location.pathname.split('/').pop();

  // Index Page (Landing Page)
  if (currentPage === 'index.html' || currentPage === '') {
    // Add floating animation to hero icons
    const floatingIcons = document.querySelectorAll('.floating-icon');
    floatingIcons.forEach(icon => {
      icon.style.animationDelay = Math.random() * 2 + 's';
    });

    // Feature card hover effects (already in CSS, but can add JS if needed)
  }

  // Login Page
  if (currentPage === 'login.html') {
    const loginForm = document.querySelector('form[action="/login"]');
    if (loginForm) {
      loginForm.addEventListener('submit', function(e) {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (!email || !password) {
          e.preventDefault();
          alert('Please fill in all fields.');
        } else if (!/\S+@\S+\.\S+/.test(email)) {
          e.preventDefault();
          alert('Please enter a valid email.');
        }
        // Add more validation as needed
      });
    }

    // Google Login Button (placeholder)
    const googleBtn = document.querySelector('.google-btn');
    if (googleBtn) {
      googleBtn.addEventListener('click', function() {
        alert('Google login integration would go here.');
      });
    }
  }

  // Signup Page
  if (currentPage === 'signup.html') {
    const signupForm = document.querySelector('form[action="/signup"]');
    if (signupForm) {
      signupForm.addEventListener('submit', function(e) {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const terms = document.querySelector('input[name="terms"]').checked;

        if (!name || !email || !password || !confirmPassword) {
          e.preventDefault();
          alert('Please fill in all fields.');
        } else if (!/\S+@\S+\.\S+/.test(email)) {
          e.preventDefault();
          alert('Please enter a valid email.');
        } else if (password !== confirmPassword) {
          e.preventDefault();
          alert('Passwords do not match.');
        } else if (!terms) {
          e.preventDefault();
          alert('Please agree to the Terms & Conditions.');
        }
        // Add more validation as needed
      });
    }

    // Google Signup Button (placeholder)
    const googleBtn = document.querySelector('.google-btn');
    if (googleBtn) {
      googleBtn.addEventListener('click', function() {
        alert('Google signup integration would go here.');
      });
    }
  }

  // Groups Page
  if (currentPage === 'groups.html') {
    const createGroupBtn = document.getElementById('create-group-btn');
    if (createGroupBtn) {
      createGroupBtn.addEventListener('click', () => openModal('create-group-modal'));
    }

    const createGroupForm = document.getElementById('create-group-form');
    if (createGroupForm) {
      createGroupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const groupName = document.getElementById('group-name').value;
        const members = document.getElementById('members').value;

        if (!groupName) {
          alert('Please enter a group name.');
          return;
        }

        // Simulate group creation (in real app, send to backend)
        alert(`Group "${groupName}" created successfully!`);
        closeModal('create-group-modal');
        // Optionally, dynamically add the group to the list
      });
    }
  }

  // Dashboard Page
  if (currentPage === 'dashboard.html') {
    // Simulate dynamic data loading (in real app, fetch from API)
    // For now, just placeholders

    // Example: Update balance on load
    const yourBalance = document.getElementById('your-balance');
    if (yourBalance) {
      // Simulate API call
      setTimeout(() => {
        yourBalance.textContent = '+$150.00'; // Example update
      }, 1000);
    }

    // Add click handlers for action cards if needed
    const actionCards = document.querySelectorAll('.action-card');
    actionCards.forEach(card => {
      card.addEventListener('click', function() {
        const link = this.getAttribute('href');
        if (link) {
          window.location.href = link;
        }
      });
    });
  }

  // General Animations (e.g., fade in on scroll)
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document.querySelectorAll('.feature-card, .stat-card, .action-card, .group-card').forEach(el => {
    observer.observe(el);
  });
});

const joinGroupBtn = document.getElementById('join-group-btn');
if (joinGroupBtn) {
  joinGroupBtn.addEventListener('click', () => openModal('join-group-modal'));
}

const joinGroupForm = document.getElementById('join-group-form');
if (joinGroupForm) {
  joinGroupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const groupCode = document.getElementById('group-code').value;
    if (!groupCode) {
      alert('Please enter a group code or invite link.');
      return;
    }
    // Simulate joining group
    alert(`Joined group with code: ${groupCode}`);
    closeModal('join-group-modal');
  });
}

// Add fade-in class to CSS if not present
// .fade-in { opacity: 1; transform: translateY(0); transition: all 0.6s ease; }
// Initially set opacity: 0; transform: translateY(20px); on observed elements