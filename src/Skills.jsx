import React from 'react';

function Skills() {
  const skills = [
    {
      id: 1,
      tag: 'Programming Language',
      title: 'C 🔵',
      level: 75,
      emoji: '©️',
      gradient: 'linear-gradient(135deg, #A8B9CC 0%, #7A8B9A 100%)'
    },
    {
      id: 2,
      tag: 'Programming Language',
      title: 'C++ ⚡',
    
      level: 80,
  
      emoji: '⚡',
      gradient: 'linear-gradient(135deg, #00599C 0%, #004482 100%)'
    },
    {
      id: 3,
      tag: 'Scripting Language',
      title: 'Python 🐍',
      
      level: 50,
  
      emoji: '🐍',
      gradient: 'linear-gradient(135deg, #FFD43B 0%, #FFE873 100%)'
    },
    {
      id: 4,
      tag: 'Web Development',
      title: 'JavaScript 🚀',
      desc: 'ES6+, async/await, DOM manipulation, full stack development. Browser la magic panra tool.',
      level: 60,
      years: '3+ Years',
      emoji: '🚀',
      gradient: 'linear-gradient(135deg, #F7DF1E 0%, #F0DB4F 100%)'
    },
    {
      id: 5,
      tag: 'Frontend Framework',
      title: 'React ⚛️',
      level: 73,
      years: '2+ Years',
      emoji: '⚛️',
      gradient: 'linear-gradient(135deg, #61DAFB 0%, #21A1F1 100%)'
    },
    {
      id: 6,
      tag: 'Data & Analytics',
      title: 'Data Science 📊',
      level: 80,
      emoji: '📊',
      gradient: 'linear-gradient(135deg, #FF6B6B 0%, #EE5A6F 100%)'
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
        My Tech Arsenal 💻
      </h2>
      
      <p style={{
        textAlign: 'center', 
        color: '#666', 
        marginBottom: '60px', 
        fontSize: '1.1rem'
      }}>
        <span style={{color: '#f5576c', fontWeight: 'bold'}}>Code</span> → 
        <span style={{color: '#007bff', fontWeight: 'bold'}}> Build</span> → 
        <span style={{color: '#28a745', fontWeight: 'bold'}}> Ship</span> - My toolkit
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '30px'
      }}>
        {skills.map((skill) => (
          <div key={skill.id} style={cardStyle}>
            
            {/* Top Gradient Bar + Emoji */}
            <div style={{
              height: '180px',
              background: skill.gradient,
              borderRadius: '16px 16px 0 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '5rem',
              position: 'relative'
            }}>
              {skill.emoji}
              {/* Level Badge */}
              <div style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'rgba(255,255,255,0.95)',
                padding: '8px 16px',
                borderRadius: '20px',
                fontWeight: '700',
                fontSize: '1.1rem',
                color: '#1a1a1a',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}>
                {skill.level}%
              </div>
            </div>

            {/* Content */}
            <div style={{padding: '30px'}}>
              <div style={tagStyle}>{skill.tag}</div>
              
              <h3 style={{fontSize: '1.6rem', marginBottom: '12px', color: '#1a1a1a'}}>
                {skill.title}
              </h3>
              
              <p style={{fontSize: '1rem', lineHeight: '1.7', color: '#555', marginBottom: '20px'}}>
                {skill.desc}
              </p>

              {/* Experience Badge */}
              <div style={{marginBottom: '20px'}}>
                <span style={{
                  padding: '8px 16px',
                  background: '#f1f3f5',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#495057'
                }}>
                  ⏱️ {skill.years} Experience
                </span>
              </div>

              {/* Progress Bar */}
              <div style={{
                width: '100%',
                height: '10px',
                background: '#e9ecef',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${skill.level}%`,
                  height: '100%',
                  background: skill.gradient,
                  borderRadius: '10px',
                  transition: 'width 1s ease-out'
                }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Current Learning Card */}
      <div style={{
        marginTop: '60px',
        padding: '40px',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        borderRadius: '20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h3 style={{fontSize: '1.8rem', marginBottom: '10px'}}>Currently Learning...</h3>
        <p style={{opacity: 0.8, marginBottom: '20px', fontSize: '1.1rem'}}>
          Python Full stack📚
        </p>
        <div style={{fontSize: '2rem'}}>⚡ Always Growing ⚡</div>
      </div>

    </section>
  )
}

// Styles - Same as Projects.jsx vibe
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

export default Skills;