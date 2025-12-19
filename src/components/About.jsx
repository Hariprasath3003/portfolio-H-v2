import { motion } from 'framer-motion';
import { aboutData } from '../data';
import './About.css';
import { FaCode, FaServer, FaTools } from 'react-icons/fa';

const About = () => {
  return (
    <div className="section about" id="about">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="section-title"
      >
        About Me
      </motion.h2>

      <div className="bento-grid">
        {/* Bio Card */}
        <motion.div
          className="bento-item bio-card glass"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3>Who I Am</h3>
          <p>{aboutData.bio}</p>
          <div className="bio-tags">
            <span>🚀 Problem Solver</span>
            <span>💻 Full Stack</span>
            <span>🌐 Web Enthusiast</span>
          </div>
        </motion.div>

        {/* Avatar/Image Card */}
        <motion.div
          className="bento-item image-card glass"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <img src="/assets/avatar.jpg" alt="Hari Prasath" className="about-avatar" />
        </motion.div>



        {/* Skills Cards */}
        <motion.div
          className="bento-item skills-card glass"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="skill-column">
            <FaCode className="skill-icon" />
            <h4>Frontend</h4>
            <p>{aboutData.skills[0].items.join(', ')}</p>
          </div>
          <div className="skill-column">
            <FaServer className="skill-icon" />
            <h4>Backend</h4>
            <p>{aboutData.skills[1].items.join(', ')}</p>
          </div>
          <div className="skill-column">
            <FaTools className="skill-icon" />
            <h4>Tools</h4>
            <p>{aboutData.skills[2].items.join(', ')}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
