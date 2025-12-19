
const Footer = () => {
    return (
        <footer style={{
            textAlign: 'center',
            padding: '20px',
            color: '#8892b0',
            fontSize: '0.9rem',
            marginTop: '50px',
            borderTop: '1px solid var(--glass-border)'
        }}>
            <p>&copy; {new Date().getFullYear()} HARI PRASATH G. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
