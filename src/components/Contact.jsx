import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setStatus('Sending...');
        setTimeout(() => {
            setStatus('Message sent successfully!');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setStatus(''), 3000);
        }, 1500);
    };

    return (
        <div className="section contact" id="contact">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="section-title"
            >
                Get In Touch
            </motion.h2>
            <div className="contact-content">
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    className="contact-info glass"
                >
                    <h3>Let's Talk</h3>
                    <p>I'm open to new opportunities and collaborations. Feel free to reach out!</p>
                    <div className="social-links">
                        <a href="https://github.com/hariprasath3003" target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a>
                        <a href="https://linkedin.com/in/hariprasathcse" target="_blank" rel="noopener noreferrer"><FaLinkedin /> LinkedIn</a>
                        <a href="mailto:hariprasathgcse@gmail.com"><FaEnvelope /> hariprasathgcse@gmail.com</a>
                    </div>
                </motion.div>

                <motion.form
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    className="contact-form glass"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="subject">Subject</label>
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn-submit">Send Message</button>
                    {status && <p className="status-msg">{status}</p>}
                </motion.form>
            </div >
        </div >
    );
};

export default Contact;
