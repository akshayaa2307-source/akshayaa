import fs from 'fs';
import PDFDocument from 'pdfkit';

// Create a professional PDF Resume for Akshayaa
function generateResume() {
  const doc = new PDFDocument({
    size: 'A4',
    margins: {
      top: 50,
      bottom: 50,
      left: 50,
      right: 50
    }
  });

  // Pipe the PDF to the public directory
  const stream = fs.createWriteStream('public/Akshayaa_Resume.pdf');
  doc.pipe(stream);

  // Modern Color Palette
  const PRIMARY_COLOR = '#DB2777'; // Pink-600
  const TEXT_DARK = '#1F2937';    // Gray-800
  const TEXT_MUTED = '#4B5563';   // Gray-600
  const LIGHT_BG = '#F3F4F6';     // Gray-100
  const ACCENT_COLOR = '#F43F5E';  // Rose-500

  // Helper for drawing visual dividers
  function drawDivider(y) {
    doc.strokeColor(LIGHT_BG)
       .lineWidth(1)
       .moveTo(50, y)
       .lineTo(545, y)
       .stroke();
  }

  // HEADER SECTION
  doc.fillColor(PRIMARY_COLOR)
     .fontSize(28)
     .font('Helvetica-Bold')
     .text('AKSHAYAA', { tracking: 1.5 });

  doc.moveDown(0.25);

  doc.fillColor(TEXT_DARK)
     .fontSize(14)
     .font('Helvetica-Bold')
     .text('FULL STACK DEVELOPER / SOFTWARE ENGINEER', { tracking: 1 });

  doc.moveDown(0.4);

  // Contact Info
  doc.fillColor(TEXT_MUTED)
     .fontSize(9.5)
     .font('Helvetica')
     .text('akshayaa.dev  |  akshayaa@example.com  |  github.com/akshayaa  |  linkedin.com/in/akshayaa');

  doc.moveDown(1.5);
  let currentY = doc.y;
  drawDivider(currentY);
  doc.moveDown(1);

  // PROFESSIONAL SUMMARY
  doc.fillColor(PRIMARY_COLOR)
     .fontSize(12)
     .font('Helvetica-Bold')
     .text('PROFESSIONAL SUMMARY', { characterSpacing: 1 });
  
  doc.moveDown(0.5);
  doc.fillColor(TEXT_DARK)
     .fontSize(10)
     .font('Helvetica')
     .lineGap(3)
     .text(
       'Highly skilled and detail-oriented Full Stack Developer with 3+ years of experience specializing in React.js, modern JavaScript, Node.js, and high-performance user interfaces. Passionate about engineering modular components, clean styling, and premium user experiences. Proven track record of translating complex product designs into scalable and responsive web applications.',
       { width: 495, align: 'justify' }
     );

  doc.moveDown(1.2);
  currentY = doc.y;
  drawDivider(currentY);
  doc.moveDown(0.8);

  // CORE SKILLS
  doc.fillColor(PRIMARY_COLOR)
     .fontSize(12)
     .font('Helvetica-Bold')
     .text('CORE SKILLS', { characterSpacing: 1 });

  doc.moveDown(0.6);

  const skills = [
    { category: 'Frontend', items: 'React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Vite, Redux Toolkit, Framer Motion' },
    { category: 'Backend', items: 'Node.js, Express.js, RESTful APIs, GraphQL, MongoDB, PostgreSQL' },
    { category: 'Tools & Workflows', items: 'Git, GitHub, VS Code, Postman, Webpack, Responsive Design, Agile/Scrum' }
  ];

  skills.forEach(skill => {
    doc.fillColor(TEXT_DARK)
       .fontSize(10)
       .font('Helvetica-Bold')
       .text(`• ${skill.category}: `, { continued: true })
       .font('Helvetica')
       .fillColor(TEXT_MUTED)
       .text(skill.items);
    doc.moveDown(0.4);
  });

  doc.moveDown(0.8);
  currentY = doc.y;
  drawDivider(currentY);
  doc.moveDown(0.8);

  // PROFESSIONAL EXPERIENCE
  doc.fillColor(PRIMARY_COLOR)
     .fontSize(12)
     .font('Helvetica-Bold')
     .text('PROFESSIONAL EXPERIENCE', { characterSpacing: 1 });

  doc.moveDown(0.6);

  // Job 1
  doc.fillColor(TEXT_DARK)
     .fontSize(11)
     .font('Helvetica-Bold')
     .text('Full Stack Developer', { continued: true })
     .font('Helvetica')
     .fillColor(TEXT_MUTED)
     .text('  |  TechSphere Solutions', { continued: true })
     .font('Helvetica-Oblique')
     .text(' (2024 - Present)', { align: 'right' });

  doc.moveDown(0.3);
  doc.fillColor(TEXT_MUTED)
     .fontSize(9.5)
     .font('Helvetica')
     .lineGap(2)
     .text('• Designed and implemented interactive dashboard features using React.js and TailwindCSS, improving load times by 35%.')
     .text('• Built and maintained scalable Node.js microservices and REST APIs, handling 10k+ daily active users.')
     .text('• Collaborated closely with UI/UX designers to translate Figma visual concepts into clean, reusable React components.');

  doc.moveDown(0.8);

  // Job 2
  doc.fillColor(TEXT_DARK)
     .fontSize(11)
     .font('Helvetica-Bold')
     .text('Frontend Developer', { continued: true })
     .font('Helvetica')
     .fillColor(TEXT_MUTED)
     .text('  |  PixelCraft Studio', { continued: true })
     .font('Helvetica-Oblique')
     .text(' (2022 - 2024)', { align: 'right' });

  doc.moveDown(0.3);
  doc.fillColor(TEXT_MUTED)
     .fontSize(9.5)
     .font('Helvetica')
     .lineGap(2)
     .text('• Crafted pixel-perfect, responsive web pages and single-page applications (SPAs) with modern visual animations.')
     .text('• Integrated third-party REST APIs and optimized application states using React Context and Redux Toolkit.')
     .text('• Achieved a 95+ performance rating on Google Lighthouse through resource optimization, code-splitting, and asset lazy-loading.');

  doc.moveDown(1.2);
  currentY = doc.y;
  drawDivider(currentY);
  doc.moveDown(0.8);

  // PROJECTS
  doc.fillColor(PRIMARY_COLOR)
     .fontSize(12)
     .font('Helvetica-Bold')
     .text('KEY PROJECTS', { characterSpacing: 1 });

  doc.moveDown(0.6);

  const projects = [
    {
      name: 'Personal Portfolio Website',
      tech: 'React, Vite, Framer Motion, Tailwind CSS',
      desc: 'A premium, high-performance web portfolio featuring elegant dark mode, glassmorphism UI, and fluid custom animations.'
    },
    {
      name: 'TaskFlow Application',
      tech: 'Node.js, Express, React, MongoDB',
      desc: 'A real-time collaborative task management board with full drag-and-drop workspace controls and user auth.'
    }
  ];

  projects.forEach(project => {
    doc.fillColor(TEXT_DARK)
       .fontSize(10.5)
       .font('Helvetica-Bold')
       .text(project.name, { continued: true })
       .font('Helvetica')
       .fillColor(TEXT_MUTED)
       .text(`  (${project.tech})`);
    
    doc.moveDown(0.25);
    doc.fillColor(TEXT_MUTED)
       .fontSize(9.5)
       .font('Helvetica')
       .text(project.desc);
    doc.moveDown(0.6);
  });

  doc.moveDown(0.4);
  currentY = doc.y;
  drawDivider(currentY);
  doc.moveDown(0.8);

  // EDUCATION
  doc.fillColor(PRIMARY_COLOR)
     .fontSize(12)
     .font('Helvetica-Bold')
     .text('EDUCATION', { characterSpacing: 1 });

  doc.moveDown(0.5);
  doc.fillColor(TEXT_DARK)
     .fontSize(10.5)
     .font('Helvetica-Bold')
     .text('Bachelor of Science in Information Technology', { continued: true })
     .font('Helvetica')
     .fillColor(TEXT_MUTED)
     .text('  |  First Class with Distinction');

  // End the document
  doc.end();
  
  stream.on('finish', () => {
    console.log('Resume PDF generated successfully at public/Akshayaa_Resume.pdf!');
  });
}

generateResume();
