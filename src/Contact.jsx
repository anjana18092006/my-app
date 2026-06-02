import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const contactInfo = [
    {
      id: 1,
      tag: 'Call Me',
      title: 'Phone 📱',
      value: '9080201095',
      emoji: '📞',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      link: 'tel:9080201095'
    },
    {
      id: 2,
      tag: 'Mail Me',
      title: 'Email ✉️',
  
      value: 'anjanarengam07@gmail.com',
      emoji: '📧',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      link: 'mailto:anjanarengam07@gmail.com'
    },
    {
      id: 3,
      tag: 'Visit Me',
      title: 'Location 📍',
      desc: 'Thirumalapuram, Tenkasi District, Tamil Nadu',
      value: 'Tenkasi, TN',
      emoji: '🗺️',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      link: 'https://maps.google.com/?q=Thirumalapuram,Tenkasi'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${formData.name}! "Thank you for reaching out! Your message has been sent successfully. I’ll get back to you as soon as possible." 🚀`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={{background: '#fafafa', minHeight: '100vh'}}>
      <section style={{
        padding: '80px 20px',
        maxWidth: '1200px',
        margin: '0 auto',
        fontFamily: 'system-ui'
      }}>
        
        <h2 style={{
          fontSize: '2.5rem', 
          marginBottom: '10px', 
          textAlign: 'center'
        }}>
          Let's Connect! 🤝
        </h2>
        
        <p style={{
          textAlign: 'center', 
          color: '#666', 
          marginBottom: '60px', 
          fontSize: '1.1rem'
        }}>
          <span style={{color: '#f5576c', fontWeight: 'bold'}}>Anjana Rengam</span> - 
          <span style={{color: '#007bff', fontWeight: 'bold'}}> Full Stack Trainee</span>
        </p>

        {/* Contact Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '30px',
          marginBottom: '60px'
        }}>
          {contactInfo.map((contact) => (
            <a 
              key={contact.id} 
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <div style={cardStyle}>
                
                {/* Top Gradient Bar + Emoji */}
                <div style={{
                  height: '180px',
                  background: contact.gradient,
                  borderRadius: '16px 16px 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '5rem'
                }}>
                  {contact.emoji}
                </div>

                {/* Content */}
                <div style={{padding: '30px'}}>
                  <div style={tagStyle}>{contact.tag}</div>
                  
                  <h3 style={{fontSize: '1.6rem', marginBottom: '12px', color: '#1a1a1a'}}>
                    {contact.title}
                  </h3>
                  
                  <p style={{fontSize: '1rem', lineHeight: '1.7', color: '#555', marginBottom: '20px'}}>
                    {contact.desc}
                  </p>

                  <div style={{
                    padding: '12px 20px',
                    background: '#f1f3f5',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#495057',
                    textAlign: 'center'
                  }}>
                    {contact.value}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Contact Form Card */}
        <div style={{
          background: '#fff',
          borderRadius: '20px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
          border: '1px solid #f0f0f0',
          overflow: 'hidden'
        }}>
          
          {/* Top Gradient Bar */}
          <div style={{
            height: '120px',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem'
          }}>
            💬
          </div>

          {/* Form */}
          <div style={{padding: '40px'}}>
            <div style={tagStyle}>Send Message</div>
            
            <h3 style={{fontSize: '1.8rem', marginBottom: '25px', color: '#1a1a1a'}}>
             Message 🚀
            </h3>
            
            <form onSubmit={handleSubmit}>
              <div style={{marginBottom: '20px'}}>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  style={inputStyle}
                />
              </div>
              
              <div style={{marginBottom: '20px'}}>
                <input
                  type="email"
                  placeholder=" Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  style={inputStyle}
                />
              </div>
              
              <div style={{marginBottom: '25px'}}>
                <textarea
                  placeholder="Comments"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows="5"
                  style={{...inputStyle, resize: 'vertical', fontFamily: 'system-ui'}}
                />
              </div>

              <button type="submit" style={buttonPrimary}>
                Send Message 📨
              </button>
            </form>
          </div>
        </div>

        {/* Available Card */}
        <div style={{
          marginTop: '60px',
          padding: '40px',
          background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
          borderRadius: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{fontSize: '1.8rem', marginBottom: '10px'}}>Available for Work!</h3>
          <p style={{opacity: 0.9, marginBottom: '20px', fontSize: '1.1rem'}}>
            Freelance • Internship • Full-time • Collaboration
          </p>
          <div style={{fontSize: '2rem'}}>⚡ Let's Build Something Amazing ⚡</div>
        </div>

      </section>
    </div>
  )
}

// Styles
const cardStyle = {
  background: '#fff',
  borderRadius: '16px',
  boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
  border: '1px solid #f0f0f0',
  overflow: 'hidden',
  transition: 'transform 0.3s ease',
  cursor: 'pointer',
  height: '100%'
};

const tagStyle = {
  display: 'inline-block',
  padding: '6px 14px',
  background: '#e7f3ff',
  color: '#007bff',
  borderRadius: '20px',
  fontSize: '0.85rem',
  fontWeight: '600',
  marginBottom: '15px'
};

const inputStyle = {
  width: '100%',
  padding: '14px 18px',
  border: '2px solid #e9ecef',
  borderRadius: '10px',
  fontSize: '1rem',
  outline: 'none',
  transition: 'border 0.3s ease',
  boxSizing: 'border-box'
};

const buttonPrimary = {
  width: '100%',
  padding: '14px 20px',
  background: '#007bff',
  color: 'white',
  borderRadius: '10px',
  fontWeight: '700',
  fontSize: '1.1rem',
  border: 'none',
  cursor: 'pointer',
  transition: 'background 0.3s ease'
};

export default Contact;