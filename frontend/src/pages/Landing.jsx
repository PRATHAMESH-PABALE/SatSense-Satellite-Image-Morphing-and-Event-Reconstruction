import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const features = [
    {
      icon: "🛰️",
      title: "Satellite Imagery Analysis",
      description: "Access high-resolution satellite imagery from multiple sources to analyze events with precision"
    },
    {
      icon: "📊",
      title: "Before & After Comparison",
      description: "Interactive visualization tools to compare pre and post-event imagery side by side"
    },
    {
      icon: "📍",
      title: "Geographic Mapping",
      description: "Pinpoint exact locations and measure the geographic extent of natural disasters"
    },
    {
      icon: "⚡",
      title: "Real-time Processing",
      description: "Fast image processing and morphing algorithms for quick event reconstruction"
    },
    {
      icon: "🛡️",
      title: "Impact Assessment",
      description: "Automated damage assessment and impact quantification using AI-powered analysis"
    },
    {
      icon: "🌍",
      title: "Global Coverage",
      description: "Monitor and analyze events anywhere in the world with comprehensive satellite coverage"
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Select Event Location",
      description: "Choose the geographic area and time period you want to analyze"
    },
    {
      step: "2",
      title: "Load Satellite Data",
      description: "Our system retrieves relevant satellite imagery from before and after the event"
    },
    {
      step: "3",
      title: "Analyze & Visualize",
      description: "View interactive comparisons and detailed impact assessments of the event"
    }
  ];

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroBackground}></div>
        <div style={styles.heroPattern}></div>
        
        <div style={styles.heroContent}>
          <div style={styles.badge}>
            <span style={styles.badgeIcon}>🛰️</span>
            <span style={styles.badgeText}>Powered by Advanced Satellite Technology</span>
          </div>
          
          <h1 style={styles.mainTitle}>SatSense</h1>
          
          <p style={styles.subtitle}>
            Satellite Image Morphing & Event Reconstruction
          </p>
          
          <p style={styles.description}>
            Reconstruct and visualize real-world events such as natural disasters using satellite imagery. 
            Analyze before-and-after scenarios with interactive visualization and comprehensive impact assessment.
          </p>
          
          <button 
            onClick={handleLogin}
            style={styles.ctaButton}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(37, 99, 235, 0.2)';
            }}
          >
            <span>Sign in with Google</span>
            <span style={styles.arrow}>→</span>
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div style={styles.section}>
        <div style={styles.sectionContent}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Powerful Features</h2>
            <p style={styles.sectionSubtitle}>
              Everything you need for comprehensive satellite event analysis
            </p>
          </div>
          
          <div style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div 
                key={index}
                style={styles.featureCard}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#3b82f6';
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#e0e7ff';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.08)';
                }}
              >
                <div style={styles.featureIcon}>{feature.icon}</div>
                <h3 style={styles.featureTitle}>{feature.title}</h3>
                <p style={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div style={styles.sectionAlt}>
        <div style={styles.sectionContent}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>How It Works</h2>
            <p style={styles.sectionSubtitle}>
              Three simple steps to analyze any event
            </p>
          </div>
          
          <div style={styles.stepsGrid}>
            {howItWorks.map((item, index) => (
              <div key={index} style={styles.stepCard}>
                <div style={styles.stepNumber}>{item.step}</div>
                <h3 style={styles.stepTitle}>{item.title}</h3>
                <p style={styles.stepDescription}>{item.description}</p>
                {index < howItWorks.length - 1 && (
                  <div style={styles.stepConnector}>→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Use Cases Section */}
      <div style={styles.section}>
        <div style={styles.sectionContent}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Event Coverage</h2>
            <p style={styles.sectionSubtitle}>
              Analyze various types of natural disasters and events
            </p>
          </div>
          
          <div style={styles.eventsGrid}>
            {['Floods', 'Wildfires', 'Earthquakes', 'Hurricanes', 'Tsunamis', 'Landslides', 'Volcanic Activity', 'Droughts'].map((event, index) => (
              <div 
                key={index}
                style={styles.eventCard}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = '#3b82f6';
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(59, 130, 246, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = '#dbeafe';
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.08)';
                }}
              >
                <div style={styles.eventEmoji}>
                  {index % 4 === 0 ? '🌊' : index % 4 === 1 ? '🔥' : index % 4 === 2 ? '⚡' : '🌪️'}
                </div>
                <h3 style={styles.eventTitle}>{event}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={styles.ctaSection}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Ready to Get Started?</h2>
          <p style={styles.ctaDescription}>
            Join SatSense today and start analyzing satellite imagery to understand the impact of natural disasters
          </p>
          <button 
            onClick={handleLogin}
            style={styles.ctaButton}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(37, 99, 235, 0.2)';
            }}
          >
            <span>Start Analyzing Now</span>
            <span style={styles.arrow}>→</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.footerContent}>
          <p style={styles.footerText}>
            © 2025 SatSense. Empowering disaster analysis through satellite technology.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    color: '#1e293b',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    overflowX: 'hidden'
  },
  hero: {
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 50%, #ddd6fe 100%)'
  },
  heroBackground: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(147, 51, 234, 0.1) 0%, transparent 50%)'
  },
  heroPattern: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none'/%3E%3Cpath d='M0 0h30v30H0z' fill='%233b82f6' fill-opacity='0.02'/%3E%3C/svg%3E")`,
    backgroundSize: '60px 60px'
  },
  heroContent: {
    position: 'relative',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '32px',
    zIndex: 1
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    borderRadius: '9999px',
    fontSize: '14px',
    color: '#2563eb',
    fontWeight: '500',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.1)'
  },
  badgeIcon: {
    fontSize: '18px'
  },
  badgeText: {
    fontWeight: '600'
  },
  mainTitle: {
    fontSize: '96px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #1e40af 0%, #7c3aed 50%, #db2777 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    lineHeight: '1.1',
    margin: 0
  },
  subtitle: {
    fontSize: '32px',
    color: '#334155',
    fontWeight: '600',
    margin: 0
  },
  description: {
    fontSize: '20px',
    color: '#64748b',
    maxWidth: '800px',
    lineHeight: '1.7',
    margin: 0
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    padding: '18px 40px',
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    border: 'none',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: '600',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 30px rgba(37, 99, 235, 0.2)'
  },
  arrow: {
    fontSize: '20px',
    transition: 'transform 0.3s ease'
  },
  section: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    padding: '100px 20px',
    background: 'linear-gradient(to bottom, #ffffff, #f1f5f9)'
  },
  sectionAlt: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    padding: '100px 20px',
    background: 'linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)'
  },
  sectionContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    width: '100%'
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '80px'
  },
  sectionTitle: {
    fontSize: '56px',
    fontWeight: 'bold',
    marginBottom: '16px',
    margin: '0 0 16px 0',
    color: '#1e293b'
  },
  sectionSubtitle: {
    fontSize: '22px',
    color: '#64748b',
    margin: 0
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '40px'
  },
  featureCard: {
    padding: '40px',
    backgroundColor: '#ffffff',
    border: '2px solid #e0e7ff',
    borderRadius: '16px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.08)'
  },
  featureIcon: {
    width: '64px',
    height: '64px',
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
    marginBottom: '24px',
    boxShadow: '0 8px 20px rgba(59, 130, 246, 0.25)'
  },
  featureTitle: {
    fontSize: '24px',
    fontWeight: '700',
    marginBottom: '12px',
    margin: '0 0 12px 0',
    color: '#1e293b'
  },
  featureDescription: {
    color: '#64748b',
    lineHeight: '1.7',
    margin: 0,
    fontSize: '16px'
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '60px',
    position: 'relative'
  },
  stepCard: {
    textAlign: 'center',
    position: 'relative',
    padding: '20px'
  },
  stepNumber: {
    width: '80px',
    height: '80px',
    margin: '0 auto 32px',
    background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    fontWeight: 'bold',
    boxShadow: '0 12px 30px rgba(37, 99, 235, 0.3)',
    color: 'white'
  },
  stepConnector: {
    position: 'absolute',
    top: '40px',
    right: '-30px',
    fontSize: '48px',
    color: '#3b82f6',
    fontWeight: 'bold'
  },
  stepTitle: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '16px',
    margin: '0 0 16px 0',
    color: '#1e293b'
  },
  stepDescription: {
    color: '#64748b',
    lineHeight: '1.7',
    margin: 0,
    fontSize: '17px'
  },
  eventsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '32px'
  },
  eventCard: {
    padding: '32px',
    background: '#ffffff',
    border: '2px solid #dbeafe',
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.08)'
  },
  eventEmoji: {
    fontSize: '56px',
    marginBottom: '16px'
  },
  eventTitle: {
    fontSize: '20px',
    fontWeight: '600',
    margin: 0,
    color: '#1e293b'
  },
  ctaSection: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    padding: '100px 20px',
    background: 'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 50%, #ddd6fe 100%)',
    position: 'relative',
    overflow: 'hidden'
  },
  ctaContent: {
    maxWidth: '900px',
    margin: '0 auto',
    textAlign: 'center',
    position: 'relative',
    zIndex: 1
  },
  ctaTitle: {
    fontSize: '56px',
    fontWeight: 'bold',
    marginBottom: '24px',
    margin: '0 0 24px 0',
    color: '#1e293b'
  },
  ctaDescription: {
    fontSize: '22px',
    color: '#475569',
    marginBottom: '40px',
    margin: '0 0 40px 0',
    lineHeight: '1.7'
  },
  footer: {
    borderTop: '2px solid #e2e8f0',
    padding: '40px 20px',
    backgroundColor: '#ffffff'
  },
  footerContent: {
    maxWidth: '1280px',
    margin: '0 auto',
    textAlign: 'center'
  },
  footerText: {
    color: '#64748b',
    margin: 0,
    fontSize: '15px'
  }
};