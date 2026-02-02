
'use client';

import { useState, useEffect, useRef } from 'react';
import { signupUser, loginUser, forgotPassword, verifyOtp, resetPassword } from '../services/authService';
import { toastService } from '../utils/toast';

export default function UnifiedAuthPage() {
  const [view, setView] = useState('login'); 
  const [userRole, setUserRole] = useState('Client');
  const [isLoading, setIsLoading] = useState(false);
  
  const [showPass, setShowPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const timerRef = useRef(null);

  const [generatedCaptcha, setGeneratedCaptcha] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [otpInput, setOtpInput] = useState('');

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '',
    password: '', repeatPassword: '', 
    newPassword: '', confirmPassword: '', 
    terms: false
  });

  // ⏱️ OTP Timer Logic
  useEffect(() => {
    if (view === 'verify' && timer > 0) {
      timerRef.current = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0) {
      setCanResend(true);
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [view, timer]);

  const startTimer = () => { setTimer(60); setCanResend(false); };

  // 🔐 Captcha Logic
  const generateCaptcha = () => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let res = '';
    for (let i = 0; i < 6; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
    setGeneratedCaptcha(res);
  };

  useEffect(() => { if (view === 'signup') generateCaptcha(); }, [view]);

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  // 🚀 Actions
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await loginUser({ email: formData.email, password: formData.password });
      const token = res.token || res.client?.token;
      if (res.message === 'Login successful' || token) {
        if (token) localStorage.setItem('token', token);
        const role = (res.role || res.client?.role || userRole).toLowerCase();
        localStorage.setItem('role', role);
        toastService.success('Login Successful');
        window.location.href = role === 'attorney' ? '/attorney-panel' : '/client-panel';
      }
    } catch (err) { toastService.error(err.message || 'Login failed'); } finally { setIsLoading(false); }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.repeatPassword) return toastService.error('Passwords do not match');
    if (captchaInput.toUpperCase() !== generatedCaptcha) return toastService.error('Invalid Captcha');
    setIsLoading(true);
    try {
      await signupUser({ ...formData, role: userRole.toLowerCase(), confirmPassword: formData.repeatPassword });
      toastService.success('Account created!'); setView('login');
    } catch (err) { toastService.error(err.message); } finally { setIsLoading(false); }
  };

  const handleForgot = async (e) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    try { 
      await forgotPassword({ email: formData.email }); 
      setView('verify'); startTimer();
      toastService.success('OTP Sent');
    } catch (err) { toastService.error(err.message); } finally { setIsLoading(false); }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light-gray">
      <div className="card shadow-lg border-0 auth-card" style={{ borderTop: '5px solid var(--primary-blue)' }}>
        <div className="card-body p-4">
          
          {/* LOGIN VIEW */}
          {view === 'login' && (
            <div className="fade-in">
              <h3 className="text-center fw-bold text-blue mb-1">Welcome Back</h3>
              <p className="text-center text-muted small mb-4">Please sign in to continue</p>
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label fw-bold small">Email ID <span className="text-danger">*</span></label>
                  <input type="email" name="email" className="form-control form-control-sm" onChange={handleInput} required />
                </div>
                <div className="mb-3 position-relative">
                  <label className="form-label fw-bold small">Password <span className="text-danger">*</span></label>
                  <input type={showPass ? "text" : "password"} name="password" className="form-control form-control-sm" onChange={handleInput} required />
                  <span className="pass-toggle text-gold fw-bold" onClick={() => setShowPass(!showPass)}>
                    {showPass ? 'HIDE' : 'SHOW'}
                  </span>
                </div>
                <div className="text-end mb-3">
                  <span className="text-gold small fw-bold cursor-pointer" onClick={() => setView('forgot')}>Forgot Password?</span>
                </div>
                <button type="submit" className="btn bg-blue text-white w-100 fw-bold mb-3" disabled={isLoading}>LOG IN</button>
                <p className="text-center small">New User? <span className="text-gold fw-bold cursor-pointer" onClick={() => setView('signup')}>Create Account</span></p>
              </form>
            </div>
          )}

          {/* SIGNUP VIEW */}
          {view === 'signup' && (
            <div className="fade-in">
              <h4 className="text-center fw-bold text-blue mb-3">Create Account</h4>
              <div className="d-flex justify-content-center gap-2 mb-3">
                <button type="button" className={`btn btn-sm px-4 rounded-pill fw-bold ${userRole === 'Client' ? 'bg-blue text-white' : 'btn-outline-secondary'}`} onClick={() => setUserRole('Client')}>Client</button>
                <button type="button" className={`btn btn-sm px-4 rounded-pill fw-bold ${userRole === 'Attorney' ? 'bg-blue text-white' : 'btn-outline-secondary'}`} onClick={() => setUserRole('Attorney')}>Attorney</button>
              </div>
              <form onSubmit={handleSignup}>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="small fw-bold">First Name <span className="text-danger">*</span></label>
                    <input type="text" name="firstName" className="form-control form-control-sm" onChange={handleInput} required />
                  </div>
                  <div className="col-6">
                    <label className="small fw-bold">Last Name <span className="text-danger">*</span></label>
                    <input type="text" name="lastName" className="form-control form-control-sm" onChange={handleInput} required />
                  </div>
                </div>
                <div className="mb-2">
                  <label className="small fw-bold">Email ID <span className="text-danger">*</span></label>
                  <input type="email" name="email" className="form-control form-control-sm" onChange={handleInput} required />
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="small fw-bold">Password <span className="text-danger">*</span></label>
                    <input type="password" name="password" className="form-control form-control-sm" onChange={handleInput} required />
                  </div>
                  <div className="col-6">
                    <label className="small fw-bold">Confirm <span className="text-danger">*</span></label>
                    <input type="password" name="repeatPassword" className="form-control form-control-sm" onChange={handleInput} required />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="small fw-bold">Security Code <span className="text-danger">*</span></label>
                  <div className="d-flex gap-2">
                    <div className="bg-blue text-white px-3 py-1 rounded small fw-bold cursor-pointer" onClick={generateCaptcha}>{generatedCaptcha}</div>
                    <input type="text" className="form-control form-control-sm" placeholder="Enter Code" onChange={(e) => setCaptchaInput(e.target.value)} required />
                  </div>
                </div>
                <button type="submit" className="btn bg-blue text-white w-100 fw-bold mb-3">REGISTER</button>
                <p className="text-center small">Has Account? <span className="text-gold fw-bold cursor-pointer" onClick={() => setView('login')}>Sign In</span></p>
              </form>
            </div>
          )}

          {/* VERIFY OTP VIEW */}
          {view === 'verify' && (
            <div className="fade-in text-center">
              <h4 className="fw-bold text-blue">Verify OTP</h4>
              <p className="small text-muted mb-4">Enter OTP sent to your email</p>
              <form onSubmit={async (e) => { e.preventDefault(); try { await verifyOtp({ email: formData.email, otp: otpInput }); setView('reset'); } catch { toastService.error('Invalid OTP'); } }}>
                <input type="text" className="form-control text-center mb-4 fs-4 fw-bold" maxLength="6" onChange={(e) => setOtpInput(e.target.value)} required />
                <button type="submit" className="btn bg-blue text-white w-100 fw-bold py-2 mb-3">VERIFY OTP</button>
                <div className="small">
                  {canResend ? <span className="text-gold fw-bold cursor-pointer" onClick={handleForgot}>Resend OTP</span> : <span>Resend in <b className="text-blue">{timer}s</b></span>}
                </div>
              </form>
            </div>
          )}

          {/* RESET PASSWORD VIEW */}
          {view === 'reset' && (
            <div className="fade-in">
              <h4 className="text-center fw-bold text-blue mb-4">New Password</h4>
              <form onSubmit={async (e) => { e.preventDefault(); try { await resetPassword({ email: formData.email, newPassword: formData.newPassword, confirmPassword: formData.confirmPassword }); toastService.success('Updated!'); setView('login'); } catch (err) { toastService.error(err.message); } }}>
                <div className="mb-3 position-relative">
                  <label className="small fw-bold">New Password <span className="text-danger">*</span></label>
                  <input type={showNewPass ? "text" : "password"} name="newPassword" size="sm" className="form-control" onChange={handleInput} required />
                  <span className="pass-toggle text-gold fw-bold" onClick={() => setShowNewPass(!showNewPass)}> {showNewPass ? 'HIDE' : 'SHOW'} </span>
                </div>
                <div className="mb-4">
                  <label className="small fw-bold">Confirm Password <span className="text-danger">*</span></label>
                  <input type="password" name="confirmPassword" className="form-control" onChange={handleInput} required />
                </div>
                <button type="submit" className="btn bg-blue text-white w-100 fw-bold py-2">UPDATE PASSWORD</button>
              </form>
            </div>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {view === 'forgot' && (
            <div className="fade-in">
              <h4 className="text-center fw-bold text-blue mb-3">Reset Password</h4>
              <form onSubmit={handleForgot}>
                <div className="mb-3">
                  <label className="small fw-bold">Email ID <span className="text-danger">*</span></label>
                  <input type="email" name="email" className="form-control" placeholder="name@example.com" onChange={handleInput} required />
                </div>
                <button type="submit" className="btn bg-blue text-white w-100 fw-bold py-2">SEND OTP</button>
                <p className="text-center mt-3 small"><span className="text-gold fw-bold cursor-pointer" onClick={() => setView('login')}>Back to Login</span></p>
              </form>
            </div>
          )}

        </div>
      </div>

      <style>{`
        .auth-card { width: 100%; max-width: 380px; }
        .cursor-pointer { cursor: pointer; }
        .pass-toggle { position: absolute; right: 10px; top: 32px; font-size: 10px; cursor: pointer; }
        .fade-in { animation: fadeIn 0.4s ease-in; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}

// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import { 
//   signupUser, loginUser, forgotPassword, verifyOtp, resetPassword,
//   signupAttorney, loginAttorney, forgotPasswordAttorney, verifyOtpAttorney, resetPasswordAttorney 
// } from '../services/authService';
// import { toastService } from '../utils/toast';

// export default function UnifiedAuthPage() {
//   const [view, setView] = useState('login'); 
//   const [userRole, setUserRole] = useState('Client'); // 'Client' or 'Attorney'
//   const [isLoading, setIsLoading] = useState(false);
  
//   const [showPass, setShowPass] = useState(false);
//   const [showNewPass, setShowNewPass] = useState(false);
//   const [timer, setTimer] = useState(60);
//   const [canResend, setCanResend] = useState(false);
//   const timerRef = useRef(null);

//   const [generatedCaptcha, setGeneratedCaptcha] = useState('');
//   const [captchaInput, setCaptchaInput] = useState('');
//   const [otpInput, setOtpInput] = useState('');

//   const [formData, setFormData] = useState({
//     firstName: '', lastName: '', email: '',
//     password: '', repeatPassword: '', 
//     newPassword: '', confirmPassword: '', 
//     terms: false
//   });

//   // ⏱️ OTP Timer Logic
//   useEffect(() => {
//     if (view === 'verify' && timer > 0) {
//       timerRef.current = setInterval(() => setTimer((prev) => prev - 1), 1000);
//     } else if (timer === 0) {
//       setCanResend(true);
//       clearInterval(timerRef.current);
//     }
//     return () => clearInterval(timerRef.current);
//   }, [view, timer]);

//   const startTimer = () => { setTimer(60); setCanResend(false); };

//   // 🔐 Captcha Logic
//   const generateCaptcha = () => {
//     const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     let res = '';
//     for (let i = 0; i < 6; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
//     setGeneratedCaptcha(res);
//   };

//   useEffect(() => { if (view === 'signup') generateCaptcha(); }, [view]);

//   const handleInput = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
//   };

//   // 🚀 Login Action
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     try {
//       let res;
//       if (userRole === 'Attorney') {
//         res = await loginAttorney({ email: formData.email, password: formData.password });
//       } else {
//         res = await loginUser({ email: formData.email, password: formData.password });
//       }

//       const token = res.token || res.client?.token || res.attorney?.token;
//       if (res.message === 'Login successful' || token) {
//         if (token) localStorage.setItem('token', token);
//         const role = (res.role || res.client?.role || res.attorney?.role || userRole).toLowerCase();
//         localStorage.setItem('role', role);
//         toastService.success('Login Successful');
//         window.location.href = role === 'attorney' ? '/attorney-panel' : '/client-panel';
//       }
//     } catch (err) { 
//       toastService.error(err.message || 'Login failed'); 
//     } finally { 
//       setIsLoading(false); 
//     }
//   };

//   // 🚀 Signup Action
//   const handleSignup = async (e) => {
//     e.preventDefault();
//     if (formData.password !== formData.repeatPassword) return toastService.error('Passwords do not match');
//     if (captchaInput.toUpperCase() !== generatedCaptcha) return toastService.error('Invalid Captcha');
//     setIsLoading(true);
//     try {
//       const payload = { 
//         firstName: formData.firstName,
//         lastName: formData.lastName,
//         email: formData.email,
//         password: formData.password,
//         confirmPassword: formData.repeatPassword 
//       };

//       if (userRole === 'Attorney') {
//         await signupAttorney(payload);
//       } else {
//         await signupUser(payload);
//       }
      
//       toastService.success('Account created!'); 
//       setView('login');
//     } catch (err) { 
//       toastService.error(err.message); 
//     } finally { 
//       setIsLoading(false); 
//     }
//   };

//   // 🚀 Forgot Password Action
//   const handleForgot = async (e) => {
//     if (e) e.preventDefault();
//     setIsLoading(true);
//     try { 
//       if (userRole === 'Attorney') {
//         await forgotPasswordAttorney({ email: formData.email });
//       } else {
//         await forgotPassword({ email: formData.email });
//       }
//       setView('verify'); 
//       startTimer();
//       toastService.success('OTP Sent to Email');
//     } catch (err) { 
//       toastService.error(err.message); 
//     } finally { 
//       setIsLoading(false); 
//     }
//   };

//   // 🚀 Verify OTP Action
//   const handleVerifyOtp = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     try {
//       if (userRole === 'Attorney') {
//         await verifyOtpAttorney({ email: formData.email, otp: otpInput });
//       } else {
//         await verifyOtp({ email: formData.email, otp: otpInput });
//       }
//       setView('reset');
//     } catch (err) {
//       toastService.error('Invalid OTP');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // 🚀 Reset Password Action
//   const handleResetPassword = async (e) => {
//     e.preventDefault();
//     if (formData.newPassword !== formData.confirmPassword) return toastService.error('Passwords do not match');
//     setIsLoading(true);
//     try {
//       const payload = { 
//         email: formData.email, 
//         newPassword: formData.newPassword, 
//         confirmPassword: formData.confirmPassword 
//       };

//       if (userRole === 'Attorney') {
//         await resetPasswordAttorney(payload);
//       } else {
//         await resetPassword(payload);
//       }
      
//       toastService.success('Password Updated Successfully!'); 
//       setView('login');
//     } catch (err) { 
//       toastService.error(err.message); 
//     } finally { 
//       setIsLoading(false); 
//     }
//   };

//   return (
//     <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light-gray">
//       <div className="card shadow-lg border-0 auth-card" style={{ borderTop: '5px solid var(--primary-blue)' }}>
//         <div className="card-body p-4">
          
//           {/* LOGIN VIEW */}
//           {view === 'login' && (
//             <div className="fade-in">
//               <h3 className="text-center fw-bold text-blue mb-1">Welcome Back</h3>
//               <p className="text-center text-muted small mb-4">Please sign in to continue</p>
              
//               {/* Role Switcher */}
//               <div className="d-flex justify-content-center gap-2 mb-3">
//                 <button type="button" className={`btn btn-sm px-4 rounded-pill fw-bold ${userRole === 'Client' ? 'bg-blue text-white' : 'btn-outline-secondary'}`} onClick={() => setUserRole('Client')}>Client</button>
//                 <button type="button" className={`btn btn-sm px-4 rounded-pill fw-bold ${userRole === 'Attorney' ? 'bg-blue text-white' : 'btn-outline-secondary'}`} onClick={() => setUserRole('Attorney')}>Attorney</button>
//               </div>

//               <form onSubmit={handleLogin}>
//                 <div className="mb-3">
//                   <label className="form-label fw-bold small">Email ID <span className="text-danger">*</span></label>
//                   <input type="email" name="email" className="form-control form-control-sm" onChange={handleInput} required />
//                 </div>
//                 <div className="mb-3 position-relative">
//                   <label className="form-label fw-bold small">Password <span className="text-danger">*</span></label>
//                   <input type={showPass ? "text" : "password"} name="password" className="form-control form-control-sm" onChange={handleInput} required />
//                   <span className="pass-toggle text-gold fw-bold" onClick={() => setShowPass(!showPass)}>
//                     {showPass ? 'HIDE' : 'SHOW'}
//                   </span>
//                 </div>
//                 <div className="text-end mb-3">
//                   <span className="text-gold small fw-bold cursor-pointer" onClick={() => setView('forgot')}>Forgot Password?</span>
//                 </div>
//                 <button type="submit" className="btn bg-blue text-white w-100 fw-bold mb-3" disabled={isLoading}>
//                   {isLoading ? 'LOGGING IN...' : 'LOG IN'}
//                 </button>
//                 <p className="text-center small">New User? <span className="text-gold fw-bold cursor-pointer" onClick={() => setView('signup')}>Create Account</span></p>
//               </form>
//             </div>
//           )}

//           {/* SIGNUP VIEW */}
//           {view === 'signup' && (
//             <div className="fade-in">
//               <h4 className="text-center fw-bold text-blue mb-3">Create Account</h4>
//               <div className="d-flex justify-content-center gap-2 mb-3">
//                 <button type="button" className={`btn btn-sm px-4 rounded-pill fw-bold ${userRole === 'Client' ? 'bg-blue text-white' : 'btn-outline-secondary'}`} onClick={() => setUserRole('Client')}>Client</button>
//                 <button type="button" className={`btn btn-sm px-4 rounded-pill fw-bold ${userRole === 'Attorney' ? 'bg-blue text-white' : 'btn-outline-secondary'}`} onClick={() => setUserRole('Attorney')}>Attorney</button>
//               </div>
//               <form onSubmit={handleSignup}>
//                 <div className="row g-2 mb-2">
//                   <div className="col-6">
//                     <label className="small fw-bold">First Name <span className="text-danger">*</span></label>
//                     <input type="text" name="firstName" className="form-control form-control-sm" onChange={handleInput} required />
//                   </div>
//                   <div className="col-6">
//                     <label className="small fw-bold">Last Name <span className="text-danger">*</span></label>
//                     <input type="text" name="lastName" className="form-control form-control-sm" onChange={handleInput} required />
//                   </div>
//                 </div>
//                 <div className="mb-2">
//                   <label className="small fw-bold">Email ID <span className="text-danger">*</span></label>
//                   <input type="email" name="email" className="form-control form-control-sm" onChange={handleInput} required />
//                 </div>
//                 <div className="row g-2 mb-2">
//                   <div className="col-6">
//                     <label className="small fw-bold">Password <span className="text-danger">*</span></label>
//                     <input type="password" name="password" className="form-control form-control-sm" onChange={handleInput} required />
//                   </div>
//                   <div className="col-6">
//                     <label className="small fw-bold">Confirm <span className="text-danger">*</span></label>
//                     <input type="password" name="repeatPassword" className="form-control form-control-sm" onChange={handleInput} required />
//                   </div>
//                 </div>
//                 <div className="mb-3">
//                   <label className="small fw-bold">Security Code <span className="text-danger">*</span></label>
//                   <div className="d-flex gap-2">
//                     <div className="bg-blue text-white px-3 py-1 rounded small fw-bold cursor-pointer" onClick={generateCaptcha}>{generatedCaptcha}</div>
//                     <input type="text" className="form-control form-control-sm" placeholder="Enter Code" onChange={(e) => setCaptchaInput(e.target.value)} required />
//                   </div>
//                 </div>
//                 <button type="submit" className="btn bg-blue text-white w-100 fw-bold mb-3" disabled={isLoading}>
//                   {isLoading ? 'CREATING...' : 'REGISTER'}
//                 </button>
//                 <p className="text-center small">Has Account? <span className="text-gold fw-bold cursor-pointer" onClick={() => setView('login')}>Sign In</span></p>
//               </form>
//             </div>
//           )}

//           {/* VERIFY OTP VIEW */}
//           {view === 'verify' && (
//             <div className="fade-in text-center">
//               <h4 className="fw-bold text-blue">Verify OTP</h4>
//               <p className="small text-muted mb-4">Enter OTP sent to your email</p>
//               <form onSubmit={handleVerifyOtp}>
//                 <input type="text" className="form-control text-center mb-4 fs-4 fw-bold" maxLength="6" onChange={(e) => setOtpInput(e.target.value)} required />
//                 <button type="submit" className="btn bg-blue text-white w-100 fw-bold py-2 mb-3" disabled={isLoading}>
//                   {isLoading ? 'VERIFYING...' : 'VERIFY OTP'}
//                 </button>
//                 <div className="small">
//                   {canResend ? <span className="text-gold fw-bold cursor-pointer" onClick={handleForgot}>Resend OTP</span> : <span>Resend in <b className="text-blue">{timer}s</b></span>}
//                 </div>
//               </form>
//             </div>
//           )}

//           {/* RESET PASSWORD VIEW */}
//           {view === 'reset' && (
//             <div className="fade-in">
//               <h4 className="text-center fw-bold text-blue mb-4">New Password</h4>
//               <form onSubmit={handleResetPassword}>
//                 <div className="mb-3 position-relative">
//                   <label className="small fw-bold">New Password <span className="text-danger">*</span></label>
//                   <input type={showNewPass ? "text" : "password"} name="newPassword" size="sm" className="form-control" onChange={handleInput} required />
//                   <span className="pass-toggle text-gold fw-bold" onClick={() => setShowNewPass(!showNewPass)}> {showNewPass ? 'HIDE' : 'SHOW'} </span>
//                 </div>
//                 <div className="mb-4">
//                   <label className="small fw-bold">Confirm Password <span className="text-danger">*</span></label>
//                   <input type="password" name="confirmPassword" className="form-control" onChange={handleInput} required />
//                 </div>
//                 <button type="submit" className="btn bg-blue text-white w-100 fw-bold py-2" disabled={isLoading}>
//                   {isLoading ? 'UPDATING...' : 'UPDATE PASSWORD'}
//                 </button>
//               </form>
//             </div>
//           )}

//           {/* FORGOT PASSWORD VIEW */}
//           {view === 'forgot' && (
//             <div className="fade-in">
//               <h4 className="text-center fw-bold text-blue mb-3">Reset Password</h4>
//               <form onSubmit={handleForgot}>
//                 <div className="mb-3">
//                   <label className="small fw-bold">Email ID <span className="text-danger">*</span></label>
//                   <input type="email" name="email" className="form-control" placeholder="name@example.com" onChange={handleInput} required />
//                 </div>
//                 <button type="submit" className="btn bg-blue text-white w-100 fw-bold py-2" disabled={isLoading}>
//                   {isLoading ? 'SENDING...' : 'SEND OTP'}
//                 </button>
//                 <p className="text-center mt-3 small"><span className="text-gold fw-bold cursor-pointer" onClick={() => setView('login')}>Back to Login</span></p>
//               </form>
//             </div>
//           )}

//         </div>
//       </div>

//       <style jsx>{`
//         .auth-card { width: 100%; max-width: 380px; }
//         .cursor-pointer { cursor: pointer; }
//         .pass-toggle { position: absolute; right: 10px; top: 32px; font-size: 10px; cursor: pointer; }
//         .fade-in { animation: fadeIn 0.4s ease-in; }
//         @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
//       `}</style>
//     </div>
//   );
// }