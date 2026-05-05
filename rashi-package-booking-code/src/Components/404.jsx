import React from 'react';

const NotFoundPage = () => {
  const handleGoHome = () => {
    // Replace this with your routing logic
    window.location.href = '/bookings';
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    //   flexDirection: 'column',
      position: 'relative',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      overflow: 'hidden'
    },
    content: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    //   flexDirection: 'column',
      maxWidth: '1200px',
      width: '100%',
      padding: '2rem',
      zIndex: 2,
      position: 'relative',
      flexDirection: window.innerWidth <= 768 ? 'column' : 'row'
    },
    animation: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: window.innerWidth <= 768 ? '250px' : '400px',
      position: 'relative',
      marginBottom: window.innerWidth <= 768 ? '2rem' : '0'
    },
    fallbackAnimation: {
      width: window.innerWidth <= 480 ? '150px' : window.innerWidth <= 768 ? '200px' : '300px',
      height: window.innerWidth <= 480 ? '150px' : window.innerWidth <= 768 ? '200px' : '300px',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    floatingElements: {
      position: 'relative',
      width: '100%',
      height: '100%'
    },
    textContent: {
      flex: 1,
      textAlign: 'center',
      maxWidth: '500px',
      marginLeft: window.innerWidth <= 768 ? '0' : '2rem'
    },
    errorCode: {
      fontSize: window.innerWidth <= 480 ? '4rem' : window.innerWidth <= 768 ? '5rem' : '8rem',
      fontWeight: '700',
      background: 'linear-gradient(45deg, #D6A73A, #B8941F)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      margin: 0,
      lineHeight: 1,
      textShadow: '0 4px 8px rgba(214, 167, 58, 0.3)'
    },
    title: {
      fontSize: window.innerWidth <= 480 ? '1.5rem' : window.innerWidth <= 768 ? '2rem' : '2.5rem',
      fontWeight: '600',
      color: '#2c3e50',
      margin: '1rem 0',
      lineHeight: 1.2
    },
    description: {
      fontSize: window.innerWidth <= 768 ? '1rem' : '1.1rem',
      color: '#6c757d',
      lineHeight: 1.6,
      margin: '1.5rem 0'
    },
    subdescription: {
      fontSize: '1rem',
      color: '#D6A73A',
      fontWeight: '500',
      margin: '1rem 0 2rem 0'
    },
    homeButton: {
      background: 'linear-gradient(45deg, #D6A73A, #B8941F)',
      color: 'white',
      border: 'none',
      padding: window.innerWidth <= 768 ? '0.8rem 1.5rem' : '1rem 2rem',
      fontSize: window.innerWidth <= 768 ? '1rem' : '1.1rem',
      fontWeight: '600',
      borderRadius: '50px',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(214, 167, 58, 0.3)',
      textDecoration: 'none'
    },
    buttonIcon: {
      fontSize: '1.2rem'
    },
    backgroundDecoration: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1,
      overflow: 'hidden'
    },
    element: {
      position: 'absolute',
      borderRadius: '50%',
      opacity: 0.8
    },
    element1: {
      width: window.innerWidth <= 768 ? '50px' : '80px',
      height: window.innerWidth <= 768 ? '50px' : '80px',
      background: 'linear-gradient(45deg, #D6A73A, #E8C574)',
      top: '20%',
      left: '10%',
      animation: 'float1 6s ease-in-out infinite'
    },
    element2: {
      width: window.innerWidth <= 768 ? '40px' : '60px',
      height: window.innerWidth <= 768 ? '40px' : '60px',
      background: 'linear-gradient(45deg, #B8941F, #D6A73A)',
      top: '60%',
      right: '20%',
      animation: 'float2 6s ease-in-out infinite 2s'
    },
    element3: {
      width: window.innerWidth <= 768 ? '60px' : '100px',
      height: window.innerWidth <= 768 ? '60px' : '100px',
      background: 'linear-gradient(45deg, #E8C574, #F2D899)',
      bottom: '30%',
      left: '50%',
      animation: 'float3 6s ease-in-out infinite 4s'
    }
  };

  return (
    <>
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        .404-page-home-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(214, 167, 58, 0.4);
          background: linear-gradient(45deg, #E8C574, #D6A73A);
        }
        .404-page-home-button:active {
          transform: translateY(0);
        }
      `}</style>
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.animation}>
            <div style={styles.fallbackAnimation}>
              <div style={styles.floatingElements}>
                <div style={{...styles.element, ...styles.element1}}></div>
                <div style={{...styles.element, ...styles.element2}}></div>
                <div style={{...styles.element, ...styles.element3}}></div>
              </div>
            </div>
          </div>
          
          <div style={styles.textContent}>
            <h1 style={styles.errorCode}>404</h1>
            <h2 style={styles.title}>Page Not Found</h2>
            <p style={styles.description}>
              Oops! It seems like you've wandered off the beaten path. 
              The page you're looking for doesn't exist or has been moved.
            </p>
            <p style={styles.subdescription}>
              Let's get you back to planning your perfect resort getaway.
            </p>
            
            <button 
              className="404-page-home-button"
              style={styles.homeButton}
              onClick={handleGoHome}
            >
              <span style={styles.buttonIcon}></span>
              Go to Home
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;