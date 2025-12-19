import { motion } from 'framer-motion';
import { experienceData } from '../data';
import './Experience.css';

const Experience = () => {
    return (
        <div className="section experience" id="experience">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="section-title"
            >
                Experience
            </motion.h2>
            <div className="experience-list">
                {experienceData.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="experience-card glass"
                    >
                        <div className="exp-header">
                            <h3>{exp.role}</h3>
                            <span className="company">{exp.company}</span>
                            <span className="duration">{exp.duration}</span>
                        </div>
                        <ul className="exp-desc">
                            {exp.description.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Experience;
