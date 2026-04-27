import { useState } from "react";
import { FaGithub, FaFacebook, FaLinkedin, FaInstagramSquare } from "react-icons/fa";
import { IoShareSocial, IoSend, IoCloseCircle } from "react-icons/io5";
import Modal from "../components/modal";
import "../styles/about.css";

function About() {
  const [modalContent, setModalContent] = useState<string | null>(null);

  return (
    <> {}
      <div className="container">
        <div className="upper-info">
          <h1>Bringing the Poblacion Closer</h1>
          <p>Your digital town square for everything happening in the heart of our community.</p>
        </div>

        <div className="lower-info">
          <h1>Our Mission</h1>
          <p>Pobla was created to bridge the gap between residents and the vibrant life of the Poblacion. We believe that a connected community is a stronger community. 
            By providing a centralized, easy-to-use platform, we ensure that no event—big or small—goes unnoticed.</p>
          <p>From local festivals and municipal town halls to recreational and neighborhood workshops, Pobla is the pulse of our streets.</p>
        </div>
      </div>

      <div className="My-Buttons">
        <button className="socials" onClick={() => setModalContent('socials')}>
            <IoShareSocial size={26} />
            Social Links
        </button>
        
        <button className="contact" onClick={() => setModalContent('contact')}>
            <IoSend size={26} />
            Contact Me
        </button>
      </div>

      <Modal isOpen={modalContent !== null} onClose={() => setModalContent(null)} className={modalContent ? `modal-${modalContent}` : ''}>
          {modalContent === 'socials' && (
              <div className="modals">
                  <div className="modal-head">
                      <h3>Social Links</h3>
                      <button onClick={() => setModalContent(null)} aria-label="Close modal">
                        <IoCloseCircle size={30} />
                      </button>
                  </div>
                  <div className="modal-lists">
                      <a href="https://github.com/Maattooo/" target="_blank" rel="noopener noreferrer"><FaGithub size={40} /></a>
                      <a href="https://www.facebook.com/martinjunio.mamaradlo/" target="_blank" rel="noopener noreferrer"><FaFacebook size={40} /></a>
                      <a href="https://www.instagram.com/mrtn_mmrdlo/" target="_blank" rel="noopener noreferrer"><FaInstagramSquare size={40} /></a>
                      <a href="https://www.linkedin.com/in/martin-mamaradlo/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={40} /></a>
                  </div>
              </div>
          )}
          
          {modalContent === 'contact' && (
              <div className="modals">
                  <div className="modal-head">
                      <h3>Contact Information</h3>
                      <button onClick={() => setModalContent(null)} aria-label="Close modal">
                        <IoCloseCircle size={30} />
                      </button>
                  </div>
                  <div className="modal-list">
                      <a href="https://mail.google.com/mail/u/0/?fs=1&to=mrtn.mmrdlo@gmail.com&su=Inquiry&body=&tf=cm" target="_blank" rel="noopener noreferrer">mrtn.mmrdlo@gmail.com</a>
                  </div>
              </div>
          )}
      </Modal>
    </>
  );
}

export default About;