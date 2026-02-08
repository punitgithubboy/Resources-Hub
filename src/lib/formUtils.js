import { supabase } from './supabase';

// Password hashing utility using Web Crypto API
const hashPassword = async (password) => {
  try {
    // Generate a random salt
    const salt = crypto.getRandomValues(new Uint8Array(16));

    // Convert password to ArrayBuffer
    const encoder = new TextEncoder();
    const passwordData = encoder.encode(password);

    // Import the password as a key
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      passwordData,
      'PBKDF2',
      false,
      ['deriveBits']
    );

    // Derive key using PBKDF2
    const hashBuffer = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: 100000, // High iteration count for security
        hash: 'SHA-256'
      },
      keyMaterial,
      256 // 256 bits = 32 bytes
    );

    // Convert salt and hash to base64 strings for storage
    const saltBase64 = btoa(String.fromCharCode(...salt));
    const hashBase64 = btoa(String.fromCharCode(...new Uint8Array(hashBuffer)));

    // Return combined salt:hash format for storage
    return `${saltBase64}:${hashBase64}`;
  } catch (error) {
    console.error('Error hashing password:', error);
    throw new Error('Failed to hash password');
  }
};

// Function to download files or open links automatically after form submission
export const downloadFile = (filename, formType) => {
  try {
    // For scholarship form, open Google Sheets link instead of downloading
    if (formType === 'scholarship') {
      const googleSheetsUrl = 'https://docs.google.com/spreadsheets/d/1NOBFmdgaPpckUl2NrvMzRZq1uhAKTjnUf5Xv2naezok/edit?gid=1114666609#gid=1114666609';
      window.open(googleSheetsUrl, '_blank');
      return;
    }

    // Map form types to their respective Google Sheets/Docs links or file downloads
    if (formType === 'intern-list') {
      // 50 Intern List - Google Sheets
      const url = 'https://docs.google.com/spreadsheets/d/11WEBULLLMoqdkNe2vSeYaGtBfT0aogr7KlektsUv9og/edit?gid=0#gid=0';
      window.open(url, '_blank');
      return;
    } else if (formType === 'cold-emails') {
      // Cold Emails - TinyURL link
      const url = 'https://tinyurl.com/ColdEmail2Profs';
      window.open(url, '_blank');
      return;
    } else if (formType === 'resume') {
      // Resume - Google Docs
      const url = 'https://docs.google.com/document/d/1_G7oU2M4h5ozjX8_1OcS-VOGvr0II2iWq-GTvhkPiKs/edit?usp=sharing';
      window.open(url, '_blank');
      return;
    } else if (formType === 'ai-prompts') {
      // AI Prompts - PDF download
      const filePath = '/school-counselor-ai-prompts.pdf';
      const link = document.createElement('a');
      link.href = filePath;
      link.download = filename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
      return;
    } else if (formType === 'essay') {
      // Essay - PPT download
      const filePath = '/essay-brainstorm-editable.ppt';
      const link = document.createElement('a');
      link.href = filePath;
      link.download = filename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
      return;
    }
  } catch (error) {
    console.error('Error opening link:', error);
    // Fallback: try to open the link again
    if (formType === 'scholarship') {
      window.open('https://docs.google.com/spreadsheets/d/1NOBFmdgaPpckUl2NrvMzRZq1uhAKTjnUf5Xv2naezok/edit?gid=1114666609#gid=1114666609', '_blank');
    } else if (formType === 'intern-list') {
      window.open('https://docs.google.com/spreadsheets/d/11WEBULLLMoqdkNe2vSeYaGtBfT0aogr7KlektsUv9og/edit?gid=0#gid=0', '_blank');
    } else if (formType === 'cold-emails') {
      window.open('https://tinyurl.com/ColdEmail2Profs', '_blank');
    } else if (formType === 'resume') {
      window.open('https://docs.google.com/document/d/1_G7oU2M4h5ozjX8_1OcS-VOGvr0II2iWq-GTvhkPiKs/edit?usp=sharing', '_blank');
    } else if (formType === 'ai-prompts') {
      window.open('/school-counselor-ai-prompts.pdf', '_blank');
    } else if (formType === 'essay') {
      window.open('/essay-brainstorm-editable.ppt', '_blank');
    }
  }
};

// Handle form submission
export const handleFormSubmit = async (formData, formType, setSubmitMessage, setIsSubmitting) => {
  setIsSubmitting(true);
  setSubmitMessage({ type: '', text: '' });

  // Validate password (only if email doesn't exist)
  const password = formData.password;

  // Check if Supabase is configured
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    setSubmitMessage({
      type: 'error',
      text: 'Database not configured. Please set up Supabase credentials in .env file.'
    });
    setIsSubmitting(false);
    return;
  }

  try {
    // Get the email based on form type
    const email = formType === 'ai-prompts' || formType === 'cold-emails' || formType === 'resume' || formType === 'intern-list'
      ? formData.workEmail
      : formData.email;

    // Check if email already exists in the database
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (checkError && checkError.code !== 'PGRST116') { // PGRST116 is "not found" which is fine
      console.error('Error checking email:', checkError);
    }

    // If email exists, skip database insert and just download
    if (existingUser) {
      setSubmitMessage({
        type: 'success',
        text: 'Welcome back! Download starting...'
      });

      // Trigger automatic download or open link based on form type
      if (formType === 'ai-prompts') {
        downloadFile('School-Counselor-AI-Prompts.pdf', 'ai-prompts');
      } else if (formType === 'essay') {
        downloadFile('Essay-Brainstorm-Editable.ppt', 'essay');
      } else if (formType === 'scholarship') {
        downloadFile('Scholarship-Hunter-Template', 'scholarship');
      } else if (formType === 'cold-emails') {
        downloadFile('Cold-Emails-Template.pdf', 'cold-emails');
      } else if (formType === 'resume') {
        downloadFile('Resume-Template.docx', 'resume');
      } else if (formType === 'intern-list') {
        downloadFile('50-Intern-List.xlsx', 'intern-list');
      }

      return true; // Success - download triggered
    }

    // Email doesn't exist, proceed with normal registration
    if (!password || password.length < 6) {
      setSubmitMessage({
        type: 'error',
        text: 'Password is required and must be at least 6 characters long.'
      });
      setIsSubmitting(false);
      return;
    }

    // Hash the password before storing
    let hashedPassword;
    try {
      hashedPassword = await hashPassword(password);
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'Failed to process password. Please try again.'
      });
      setIsSubmitting(false);
      return;
    }

    // Prepare data based on form type
    let cleanData = {};

    if (formType === 'ai-prompts') {
      cleanData = {
        email: formData.workEmail,
        first_name: formData.firstName,
        last_name: formData.lastName,
        password: hashedPassword, // Store hashed password
        role: formData.role,
        school_name: formData.schoolName,
        form_type: 'ai-prompts'
      };
    } else if (formType === 'essay') {
      cleanData = {
        email: formData.email,
        first_name: formData.firstName,
        last_name: formData.lastName,
        password: hashedPassword, // Store hashed password
        role: 'Student',
        student_level: formData.studentLevel || null,
        school_name: formData.schoolUniversity,
        form_type: 'essay-brainstorm'
      };
    } else if (formType === 'scholarship') {
      cleanData = {
        email: formData.email,
        first_name: formData.firstName,
        last_name: formData.lastName,
        password: hashedPassword, // Store hashed password
        role: 'Student',
        student_level: formData.studentLevel || null,
        school_name: formData.schoolUniversity,
        form_type: 'scholarship-hunter'
      };
    } else if (formType === 'cold-emails') {
      cleanData = {
        email: formData.workEmail,
        first_name: formData.firstName,
        last_name: formData.lastName,
        password: hashedPassword, // Store hashed password
        role: formData.role,
        school_name: formData.schoolName,
        form_type: 'cold-emails'
      };
    } else if (formType === 'resume') {
      cleanData = {
        email: formData.workEmail,
        first_name: formData.firstName,
        last_name: formData.lastName,
        password: hashedPassword, // Store hashed password
        role: formData.role,
        school_name: formData.schoolName,
        form_type: 'resume-template'
      };
    } else if (formType === 'intern-list') {
      cleanData = {
        email: formData.workEmail,
        first_name: formData.firstName,
        last_name: formData.lastName,
        password: hashedPassword, // Store hashed password
        role: formData.role,
        school_name: formData.schoolName,
        form_type: 'intern-list'
      };
    }

    // Remove any null, undefined, or empty string values (but keep password and form_type)
    const finalData = Object.fromEntries(
      Object.entries(cleanData).filter(([key, value]) =>
        key === 'password' || key === 'form_type' || (value !== null && value !== undefined && value !== '')
      )
    );

    // Debug logs only in development
    if (import.meta.env.DEV) {
      console.log('=== FORM SUBMISSION DEBUG ===');
      console.log('Form Type:', formType);

    }

    // --- NEW: Capture Lead for Marketing Attribution (Dual Write) ---
    try {
      // We need to access getAttributionData. Since this is a plain function, we can't use the hook directly.
      // We will read from sessionStorage manually here to match the hook's logic, 
      // OR we should pass attribution data as an argument to handleFormSubmit.
      // For now, let's read from sessionStorage + current context.

      const storageKey = 'orbit_attribution';
      let attrData = {};
      try {
        attrData = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
      } catch (e) { }

      const leadPayload = {
        email: email,
        utm_source: attrData.utm_source,
        utm_medium: attrData.utm_medium,
        utm_campaign: attrData.utm_campaign,
        gclid: attrData.gclid,
        form_type: formType,
        internal_page: window.location.pathname, // Current page
        cta: 'Get Resource' // Generic CTA text, or pass it in if needed
      };

      // Send to backend (fire and forget to not block user flow significantly, or await if critical)
      // Using auth-backend URL. Assuming it's proxy-ed or we need full URL.
      const authBaseUrl = 'https://auth.findmyorbit.com';
      // In dev, it might be localhost:4000
      const backendUrl = import.meta.env.DEV ? 'http://localhost:4000' : authBaseUrl;

      fetch(`${backendUrl}/leads/capture`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload)
      }).then(res => {
        if (!res.ok) console.warn('Lead capture failed', res.status);
        else console.log('Lead captured via /leads/capture');
      }).catch(err => console.warn('Lead capture error', err));

    } catch (leadError) {
      console.warn('Silent fail on lead capture:', leadError);
    }
    // ----------------------------------------------------------------

    if (import.meta.env.DEV) {
      console.log('Attempting to insert data:', finalData);
    }

    // Insert user data into the database
    const { data, error } = await supabase
      .from('users')
      .insert(finalData)
      .select();

    if (error) {
      if (import.meta.env.DEV) {
        console.error('❌ ERROR CODE:', error.code);
        console.error('❌ ERROR MESSAGE:', error.message);
      }

      // Handle duplicate email error - if somehow email exists now, just download
      if (error.code === '23505' || error.message?.includes('duplicate key') || error.message?.includes('unique constraint')) {
        setSubmitMessage({
          type: 'success',
          text: 'Welcome back! Download starting...'
        });

        // Trigger automatic download or open link based on form type
        if (formType === 'ai-prompts') {
          downloadFile('School-Counselor-AI-Prompts.pdf', 'ai-prompts');
        } else if (formType === 'essay') {
          downloadFile('Essay-Brainstorm-Editable.ppt', 'essay');
        } else if (formType === 'scholarship') {
          downloadFile('Scholarship-Hunter-Template', 'scholarship');
        } else if (formType === 'cold-emails') {
          downloadFile('Cold-Emails-Template.pdf', 'cold-emails');
        } else if (formType === 'resume') {
          downloadFile('Resume-Template.docx', 'resume');
        } else if (formType === 'intern-list') {
          downloadFile('50-Intern-List.xlsx', 'intern-list');
        }

        return true; // Success - download triggered
      }

      throw error;
    }

    setSubmitMessage({
      type: 'success',
      text: 'Thank you! Your information has been saved successfully. Download starting...'
    });

    // Trigger automatic download or open link based on form type
    if (formType === 'ai-prompts') {
      downloadFile('School-Counselor-AI-Prompts.pdf', 'ai-prompts');
    } else if (formType === 'essay') {
      downloadFile('Essay-Brainstorm-Editable.ppt', 'essay');
    } else if (formType === 'scholarship') {
      downloadFile('Scholarship-Hunter-Template', 'scholarship');
    } else if (formType === 'cold-emails') {
      downloadFile('Cold-Emails-Template.pdf', 'cold-emails');
    } else if (formType === 'resume') {
      downloadFile('Resume-Template.docx', 'resume');
    } else if (formType === 'intern-list') {
      downloadFile('50-Intern-List.xlsx', 'intern-list');
    }

    return true; // Success

  } catch (error) {
    console.error('Error saving data:', error);

    // Provide more specific error messages
    let errorMessage = 'There was an error saving your information. Please try again.';

    if (error.code === '23505' || error.message?.includes('duplicate key') || error.message?.includes('unique constraint')) {
      errorMessage = 'This email address has already been registered. Please use a different email or contact support if you believe this is an error.';
    } else if (error.message) {
      if (error.message.includes('relation "users" does not exist')) {
        errorMessage = 'Database table not found. Please run the SQL setup script in Supabase.';
      } else if (error.message.includes('permission denied') || error.message.includes('RLS')) {
        errorMessage = 'Permission denied. Please check your Supabase Row Level Security policies.';
      } else if (error.message.includes('violates') && !error.message.includes('duplicate')) {
        errorMessage = 'Invalid data. Please check all required fields are filled.';
      } else {
        errorMessage = `Error: ${error.message}`;
      }
    }

    setSubmitMessage({
      type: 'error',
      text: errorMessage
    });
    return false; // Failure
  } finally {
    setIsSubmitting(false);
  }
};

