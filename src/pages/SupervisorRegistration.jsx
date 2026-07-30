import React, { useState } from 'react';
import { ArrowLeft, Upload, CheckCircle, FileCheck2, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const SupervisorRegistration = () => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedId, setGeneratedId] = useState('');
  const [photoPreview, setPhotoPreview] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate HOD approval wait time briefly then generate dummy ID
    setTimeout(() => {
      // Generate dummy ID format: 26/024/0001
      const randomNum = Math.floor(Math.random() * 9000 + 1000);
      setGeneratedId(`26/024/${randomNum}`);
      setIsSubmitted(true);
    }, 800);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Modern input wrapper component
  const FormGroup = ({ label, required, children, helperText }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      {children}
      {helperText && <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{helperText}</span>}
    </div>
  );

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    background: '#f8fafc',
    color: '#334155',
    outline: 'none',
    fontSize: '0.9rem',
    transition: 'all 0.2s',
  };

  if (isSubmitted) {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '160px 2rem 4rem 2rem' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ 
            background: 'white', padding: '4rem 3rem', borderRadius: '24px', 
            boxShadow: '0 20px 40px rgba(0,0,0,0.05)', textAlign: 'center', maxWidth: '600px'
          }}
        >
          <div style={{ width: '80px', height: '80px', background: '#ecfdf5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
            <CheckCircle size={40} color="#10b981" />
          </div>
          <h2 style={{ fontSize: '2rem', color: '#002D5B', marginBottom: '1rem', fontWeight: '800' }}>Registration Submitted!</h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            Your supervisor profile details have been sent to the HOD for approval. 
            For demonstration purposes, it has been auto-approved and your ID has been generated.
          </p>
          <div style={{ 
            background: '#f8fafc', border: '2px dashed #cbd5e1', borderRadius: '16px', 
            padding: '2rem', marginBottom: '3rem'
          }}>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Your Supervisor ID</p>
            <h1 style={{ color: '#FDB813', fontSize: '2.5rem', fontWeight: '900', letterSpacing: '2px', margin: 0 }}>{generatedId}</h1>
          </div>
          <button 
            onClick={() => navigate('/supervisor-login')}
            style={{ 
              background: '#002D5B', color: 'white', border: 'none', padding: '1rem 2rem', 
              borderRadius: '12px', fontWeight: '700', fontSize: '1rem', cursor: 'pointer',
              boxShadow: '0 10px 20px rgba(0, 45, 91, 0.2)'
            }}
          >
            Return to Login
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#f1f5f9',
      paddingTop: '120px', 
      paddingBottom: '4rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        
        {/* Header Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <button 
            onClick={() => navigate('/supervisor-login')}
            style={{ 
              width: '40px', height: '40px', borderRadius: '50%', background: 'white', 
              border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#64748b'
            }}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: '2rem', color: '#002D5B', fontWeight: '800', margin: 0 }}>Supervisor Profile Registration</h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem', marginTop: '0.25rem' }}>Complete your profile details below for HOD approval.</p>
          </div>
        </div>

        {/* Main Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ background: 'white', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', overflow: 'hidden' }}
        >
          <div style={{ background: '#002D5B', padding: '1.5rem 3rem', color: 'white', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <FileCheck2 size={24} color="#FDB813" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600', letterSpacing: '0.5px' }}>Registration Form</h3>
          </div>

          <form onSubmit={handleSubmit} style={{ padding: '3rem' }}>
            
            {/* Photo Upload Section */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', alignItems: 'flex-start' }}>
              <div style={{ 
                width: '150px', height: '150px', borderRadius: '16px', background: '#f8fafc', 
                border: '2px dashed #cbd5e1', display: 'flex', flexDirection: 'column', 
                alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden'
              }}>
                {photoPreview ? (
                  <img src={photoPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <>
                    <User size={40} color="#94a3b8" style={{ marginBottom: '0.5rem' }} />
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>Upload Photo</span>
                  </>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handlePhotoUpload}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                />
              </div>
              <div>
                <h4 style={{ color: '#334155', fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Profile Photo</h4>
                <p style={{ color: '#64748b', fontSize: '0.85rem', maxWidth: '400px', lineHeight: '1.5', marginBottom: '1rem' }}>
                  Please upload a recent passport-sized photograph. Must be clearly visible, front-facing, and on a light background. (Max size: 2MB)
                </p>
                <div style={{ 
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
                  padding: '0.5rem 1rem', background: '#eff6ff', color: '#2563eb', 
                  borderRadius: '8px', fontSize: '0.85rem', fontWeight: '600'
                }}>
                  <Upload size={16} /> Choose File
                </div>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', marginBottom: '3rem' }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              
              {/* Row 1 */}
              <FormGroup label="Recognized Supervisor" required>
                <select style={inputStyle} required defaultValue="Panimalar Engineering College">
                  <option value="Anna University-CHENNAI">Anna University-CHENNAI</option>
                  <option value="Panimalar Engineering College">Panimalar Engineering College</option>
                </select>
              </FormGroup>
              <FormGroup label="Old supervisor recognition number">
                <input type="text" style={inputStyle} placeholder="Enter old ID if any" />
              </FormGroup>
              <FormGroup label="New supervisor recognition number">
                <input type="text" style={inputStyle} placeholder="Leave blank for auto-generate" disabled />
              </FormGroup>

              {/* Row 2 */}
              <FormGroup label="Name" required>
                <input type="text" style={inputStyle} required placeholder="e.g. JAYASHREE" />
              </FormGroup>
              <FormGroup label="Initial" required>
                <input type="text" style={inputStyle} required placeholder="e.g. K" />
              </FormGroup>
              <FormGroup label="Gender" required>
                <select style={inputStyle} required defaultValue="">
                  <option value="" disabled>Select Gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </FormGroup>

              {/* Row 3 */}
              <FormGroup label="Designation" required>
                <select style={inputStyle} required defaultValue="">
                  <option value="" disabled>Select Designation</option>
                  <option value="Professor">Professor</option>
                  <option value="Associate Professor">Associate Professor</option>
                  <option value="Assistant Professor">Assistant Professor</option>
                  <option value="Other">Other</option>
                </select>
              </FormGroup>
              <FormGroup label="If others Designation">
                <input type="text" style={inputStyle} placeholder="Specify if other" />
              </FormGroup>
              <FormGroup label="Nature of Employment" required>
                <select style={inputStyle} required defaultValue="Regular">
                  <option value="Regular">Regular</option>
                  <option value="Contract">Contract</option>
                </select>
              </FormGroup>

              {/* Row 4 */}
              <FormGroup label="Institute Department Code">
                <input type="text" style={inputStyle} placeholder="e.g. 4121030" />
              </FormGroup>
              <FormGroup label="Department" required>
                <select style={inputStyle} required defaultValue="">
                  <option value="" disabled>Select Department</option>
                  <option value="AI & DS">Department of Artificial Intelligence and Data Science</option>
                  <option value="CSE">Department of Computer Science and Engineering</option>
                  <option value="IT">Department of Information Technology</option>
                  <option value="ECE">Department of Electronics and Communication Engineering</option>
                </select>
              </FormGroup>
              <FormGroup label="If others Department">
                <input type="text" style={inputStyle} placeholder="Specify if other" />
              </FormGroup>

              {/* Row 5 */}
              <FormGroup label="Faculty">
                <select style={inputStyle} defaultValue="ICE">
                  <option value="ICE">Information and Communication Engineering</option>
                  <option value="ME">Mechanical Engineering</option>
                  <option value="EE">Electrical Engineering</option>
                </select>
              </FormGroup>
              <FormGroup label="Organization" required>
                <input type="text" style={inputStyle} required defaultValue="Panimalar Engineering College" />
              </FormGroup>
              <FormGroup label="Place">
                <input type="text" style={inputStyle} placeholder="Enter Place" />
              </FormGroup>

              {/* Row 6 */}
              <FormGroup label="District">
                <select style={inputStyle} defaultValue="CHENNAI">
                  <option value="CHENNAI">CHENNAI</option>
                  <option value="KANCHIPURAM">KANCHIPURAM</option>
                  <option value="THIRUVALLUR">THIRUVALLUR</option>
                </select>
              </FormGroup>
              <FormGroup label="Pincode" required>
                <input type="text" style={inputStyle} required placeholder="e.g. 600123" />
              </FormGroup>
              <FormGroup label="Mobile" required>
                <input type="tel" style={inputStyle} required placeholder="e.g. 9840660546" />
              </FormGroup>

              {/* Row 7 */}
              <FormGroup label="E-Mail" required>
                <input type="email" style={inputStyle} required placeholder="email@example.com" />
              </FormGroup>
              <FormGroup label="Date of Birth" required helperText="(Eg. DD.MM.YYYY)">
                <input type="date" style={inputStyle} required />
              </FormGroup>
              <FormGroup label="Date of Joining" required helperText="(Eg. DD.MM.YYYY)">
                <input type="date" style={inputStyle} required />
              </FormGroup>

              {/* Row 8 */}
              <FormGroup label="Date of Retirement" helperText="(Eg. DD.MM.YYYY)">
                <input type="date" style={inputStyle} />
              </FormGroup>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
              <FormGroup label="Residential Address" required>
                <textarea style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }} required placeholder="Enter full residential address"></textarea>
              </FormGroup>
              <FormGroup label="Communication Address" required>
                <textarea style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }} required placeholder="Enter full communication address"></textarea>
              </FormGroup>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e2e8f0' }}>
              <button 
                type="button"
                onClick={() => navigate('/supervisor-login')}
                style={{ 
                  padding: '1rem 2.5rem', borderRadius: '12px', background: 'white', 
                  color: '#475569', border: '1px solid #cbd5e1', fontWeight: '700', 
                  fontSize: '1rem', cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button 
                type="submit"
                style={{ 
                  padding: '1rem 3rem', borderRadius: '12px', background: '#10b981', 
                  color: 'white', border: 'none', fontWeight: '700', 
                  fontSize: '1rem', cursor: 'pointer', boxShadow: '0 10px 20px rgba(16, 185, 129, 0.2)'
                }}
              >
                Submit to HOD
              </button>
            </div>

          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default SupervisorRegistration;
