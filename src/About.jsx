import React from 'react';

function About() {
  return (
    <section style={{
      padding: '80px 20px',
      maxWidth: '900px',
      margin: '0 auto',
      fontFamily: 'system-ui'
    }}>
      
      <h2 style={{fontSize: '2.5rem', marginBottom: '10px', textAlign: 'center'}}>
        Anjana Rengam 👩‍💻🧬
      </h2>
      
      <p style={{textAlign: 'center', color: '#666', marginBottom: '50px', fontSize: '1.1rem'}}>
        Where <span style={{color: '#007bff', fontWeight: 'bold'}}>Python</span> meets <span style={{color: '#28a745', fontWeight: 'bold'}}>DNA</span>
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
        alignItems: 'center'
      }}>
        
        {/* Left side - Story */}
        <div>
          <h3 style={{fontSize: '1.8rem', marginBottom: '20px'}}>
            I speak 2 languages:
          </h3>
          
          <div style={{marginBottom: '25px'}}>
            <p style={{fontSize: '1.2rem', margin: '10px 0'}}>
              <span style={{fontSize: '1.5rem'}}>1️⃣</span> <strong>Python & React</strong> - To build things
            </p>
            <p style={{fontSize: '1.2rem', margin: '10px 0'}}>
              <span style={{fontSize: '1.5rem'}}>2️⃣</span> <strong>DNA & Genes</strong> - To decode life
            </p>
          </div>

          <p style={{fontSize: '1.1rem', lineHeight: '1.8', color: '#333'}}>
            2nd-year Bioinformatics student by day, Full Stack trainee . 
            I built a <a href="https://github.com/AnjanaRengam/c:\Users\ELCOT\Downloads\pet adoption website" 
            style={{color: '#007bff', fontWeight: '600', textDecoration: 'none', borderBottom: '2px solid #007bff'}}
            target="_blank" rel="noreferrer">
            Pet Adoption Platform</a> that proved one thing:
          </p>

          <div style={{
            marginTop: '25px',
            padding: '20px',
            background: '#f0f7ff',
            borderLeft: '4px solid #007bff',
            borderRadius: '8px'
          }}>
            <p style={{margin: 0, fontSize: '1.1rem', fontStyle: 'italic'}}>
              "Great tech isn't about code. It's about connection." 💡
            </p>
          </div>
        </div>

        {/* Right side - Stats */}
        <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
          
          <div style={{
            padding: '25px',
            background: 'linear-gradient(135deg, #0a0b0f 0%, #764ba2 100%)',
            borderRadius: '16px',
            textAlign: 'center',
            color: 'white'
          }}>
            <h3 style={{fontSize: '2.5rem', margin: '0 0 5px 0'}}>4+</h3>
            <p style={{margin: 0, opacity: 0.9}}>Live Projects</p>
          </div>

          <div style={{
            padding: '25px',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            borderRadius: '16px',
            textAlign: 'center',
            color: 'white'
          }}>
            <h3 style={{fontSize: '2.5rem', margin: '0 0 5px 0'}}>2</h3>
            <p style={{margin: 0, opacity: 0.9}}>Fields Mastering</p>
          </div>

          <div style={{
            padding: '25px',
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            borderRadius: '16px',
            textAlign: 'center',
            color: 'white'
          }}>
            <h3 style={{fontSize: '2.5rem', margin: '0 0 5px 0'}}>∞</h3>
            <p style={{margin: 0, opacity: 0.9}}>Problems to Solve</p>
          </div>

        </div>
      </div>

      <p style={{
        textAlign: 'center',
        marginTop: '50px',
        fontSize: '1.1rem',
        color: '#555'
      }}>
        <strong>Mission:</strong> Bridge biology and technology to build tools that matter 🚀
      </p>

    </section>
  )
}

export default About;