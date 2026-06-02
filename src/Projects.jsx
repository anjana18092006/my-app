import React from 'react';

function Projects() {
  const projects = [
    {
      id: 1,
      tag: 'Full Stack Project',
      title: 'Pet Adoption Platform 🐾',
      
      tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
      code: 'https://github.com/AnjanaRengam/pet-adoption',
      demo: null,
      emoji: '🐕‍🦺',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 2,
      tag: 'JavaScript Project',
      title: 'Smart Cart System 🛒',
      
      tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
      code: 'https://github.com/AnjanaRengam/js-cart', 
      demo: null,
      emoji: '🛍️',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 3,
      tag: 'React Project',
      title: 'Multi-Page React App 🔗',
    
      tech: ['React', 'React Router', 'CSS Modules'],
      code: 'https://github.com/AnjanaRengam/react-routing', // Idhu illa na '#' podu
      demo: null,
      emoji: '⚛️',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    }
  ];

  return (
    <section style={{
      padding: '80px 20px',
      maxWidth: '1200px',
      margin: '0 auto',
      fontFamily: 'system-ui',
      background: '#fafafa'
    }}>
      
      <h2 style={{
        fontSize: '2.5rem', 
        marginBottom: '10px', 
        textAlign: 'center'
      }}>
        My Project Journey 🚀
      </h2>
      
      <p style={{
        textAlign: 'center', 
        color: '#666', 
        marginBottom: '60px', 
        fontSize: '1.1rem'
      }}>
        <span style={{color: '#f5576c', fontWeight: 'bold'}}></span>  
        <span style={{color: '#007bff', fontWeight: 'bold'}}> </span> - My growth story
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '30px'
      }}>
        {projects.map((project) => (
          <div key={project.id} style={cardStyle}>
            
            {/* Top Gradient Bar + Emoji */}
            <div style={{
              height: '180px',
              background: project.gradient,
              borderRadius: '16px 16px 0 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '5rem'
            }}>
              {project.emoji}
            </div>

            {/* Content */}
            <div style={{padding: '30px'}}>
              <div style={tagStyle}>{project.tag}</div>
              
              <h3 style={{fontSize: '1.6rem', marginBottom: '12px', color: '#1a1a1a'}}>
                {project.title}
              </h3>
              
              <p style={{fontSize: '1rem', lineHeight: '1.7', color: '#555', marginBottom: '20px'}}>
                {project.desc}
              </p>

              <div style={{marginBottom: '25px'}}>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px'}}>
                  {project.tech.map((tech, i) => (
                    <span key={i} style={techBadge}>{tech}</span>
                  ))}
                </div>
              </div>
<div style={{marginTop: '20px', fontSize: '0.9rem', color: '#888'}}>
  🚧 Code will be added soon
</div>

            </div>
          </div>
        ))}
      </div>

      {/* Current Project Card */}
      <div style={{
        marginTop: '60px',
        padding: '40px',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        borderRadius: '20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h3 style={{fontSize: '1.8rem', marginBottom: '10px'}}>Currently Building...</h3>
        <p style={{opacity: 0.8, marginBottom: '20px', fontSize: '1.1rem'}}>
          This Portfolio Website 💼 | Bridging Bioinformatics + Full Stack
        </p>
        <div style={{fontSize: '2rem'}}>⚡ You are here ⚡</div>
      </div>

    </section>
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
  cursor: 'pointer'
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

const techBadge = {
  padding: '6px 14px',
  background: '#f1f3f5',
  borderRadius: '8px',
  fontSize: '0.85rem',
  fontWeight: '500',
  color: '#495057'
};

const buttonPrimary = {
  flex: 1,
  padding: '12px 20px',
  background: '#007bff',
  color: 'white',
  borderRadius: '8px',
  textDecoration: 'none',
  fontWeight: '600',
  border: 'none',
  cursor: 'pointer',
  textAlign: 'center'
};

const buttonSecondary = {
  flex: 1,
  padding: '12px 20px',
  background: 'transparent',
  color: '#007bff',
  borderRadius: '8px',
  fontWeight: '600',
  border: '2px solid #007bff',
  cursor: 'pointer'
};

export default Projects;