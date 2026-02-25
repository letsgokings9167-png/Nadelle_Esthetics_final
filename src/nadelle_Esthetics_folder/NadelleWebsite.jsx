import React, { useState } from 'react';
import styles from './NadelleWebsite.module.css';

export default function NadiaWebsiteee() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);

    return (
        <div className={styles.bigDiv}>

            {/* Hamburger Menu */}
            <div 
                className={styles.hamburger} 
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <div></div>
                <div></div>
                <div></div>
            </div>

            {/* Main Dropdown */}
            {menuOpen && (
                <div className={styles.dropdown}>
                    <a href="#home">Home</a>

                    <a 
                        target="_blank" 
                        rel="noopener noreferrer"
                        href="https://www.vagaro.com/nadelleesthetics/services"
                    >
                        Services
                    </a>

                    <a 
                        target="_blank" 
                        rel="noopener noreferrer"
                        href="https://www.vagaro.com/nadelleesthetics"
                    >
                        About
                    </a>

                    {/* Contact Dropdown Trigger */}
                    <div 
                        className={styles.contactTrigger}
                        onClick={() => setContactOpen(!contactOpen)}
                    >
                        Contact ▾
                    </div>

                    {/* Nested Contact Options */}
                    {contactOpen && (
                        <div className={styles.contactDropdown}>
                            <a href="tel:15093429385">Call (509) 342-9385</a>
                        </div>
                    )}

                    {/* Social Media Links */}
                    <div className={styles.socialLinks}>
                        <a 
                            href="https://facebook.com/NadiaMayarov" 
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fab fa-facebook"></i> Facebook | Nadia Mayorov
                        </a>
                        <a 
                            href="https://instagram.com/nadelle_esthetics" 
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fab fa-instagram"></i> Instagram | @nadelle_esthetics
                        </a>
                    </div>
                </div>
            )}

            {/* Main Image */}
            <img 
                className={styles.daImage} 
                src="https://3c25963cc8f017e31f65-7f10e9e0557bad4288a13abdbae07468.ssl.cf2.rackcdn.com//Original/102981254_411001$2026_01_11_20_07_26_8193.png" 
                alt="Esthetician"
            />

            {/* Main Text */}
            <div className={styles.daText}>
                <p>Licensed Esthetician</p>
                <p>Roseville, California</p>
                <p>Corrective & Customized Skincare</p>
                <p>Helps you achieve healthy, radiant skin through advanced treatments tailored specifically to you.</p>
                <p>Each service is designed for visible, long-lasting results.</p>
            </div>

            {/* Services Section */}
            <div className={styles.daOtherText}>
                <button className={styles.bookButton}>
                    <a 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        href="https://www.vagaro.com/nadelleesthetics"
                    >
                        Book Now
                    </a>
                </button>

                <p className={styles.sectionTitle}>Corrective Skincare</p>
                <p>Custom Corrective Facial</p>
                <p>Acne Treatment</p>
                <p>Brightening Facial</p>
                <p>Chemical Peels</p>

                <p className={styles.sectionTitle}>Beauty Enhancements</p>
                <p>Brow & Lash Services</p>
                <p>Facial & Body Waxing</p>
            </div>

            {/* Gallery Section */}
            <div className={styles.gallery}>
                <p className={styles.sectionTitle}>Image Gallery</p>
                <div className={styles.galleryGrid}>
                    <p>No images published yet...</p>
                </div>
            </div>

        </div>
    )
}