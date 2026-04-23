import React from 'react'
import './Footer.css'
import { FaDiscord, FaInstagram, FaTiktok } from 'react-icons/fa'

export default function Footer() {
return (
    <main className='sec1'>
        <section className='footer' style={{padding:'1px 1px 29px 1px',display:'grid',gap:'2rem',gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))'}}>
            <div style={{display:'grid',gap:'1rem', }}>
                <h3 className='footer1'>LOGO</h3>
                <p className='footer1' style={{lineBreak:'0.5em'}}>Making student life a little less chaotic, one deal at a time.</p>
                <span style={{display:'flex',gap:'4px',fontSize:'1.5em'}}>
                <span className='sp1' style={{color:'#8690a3'}}><FaInstagram/></span>
                <span className='sp1' style={{color:'#8690a3'}}><FaTiktok/></span>
                <span className='sp1' style={{color:'#8690a3'}}><FaDiscord/></span>
                </span>
            </div>
            <div >                
                <h3 className='footer1'>Quick Links</h3>
                <div className='footer2' style={{display:'flex',alignItems:'start',gap:'14px',marginTop:'10px',flexDirection:'column'}}>
                <span >Shipping Info</span>
                <span className='foo2' style={{}}>Returns</span>
                <span className='foo2' style={{}}>Student Perks</span>
                </div>
            </div>
            <div className='footer3'>
                <h3 className='footer1'>Support</h3>
                <div className='footer2' style={{display:'flex',alignItems:'start',gap:'2px',gap:'14px',marginTop:'10px',flexDirection:'column'}} >
                <span className='foo2' style={{}}>Help Center</span>
                <span className='foo2' style={{}}>Contact Us</span>
                <span className='foo2' style={{}}>Privacy Policy</span>
                </div>
            </div>
        </section>
        <div><hr style={{border:'1px solid #2a3d60',}}/>
        </div>
        <div className='footer4'>
            <p style={{textAlign:'center',color:'#8690a3'}}>© 2025 Logo Co. All rights reserved. | Built with ❤️ for students.</p>
        </div>
    </main>
  )
}
