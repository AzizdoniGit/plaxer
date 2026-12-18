import React, { useState } from 'react'
import "./contact.scss"
import {motion} from "framer-motion"
import { TELEGRAM, TELEGRAM_USER, PORTFOLIO } from "../../contacts"

const Contact = () => {
  const [sent, setSent] = useState(false)

  // There is no server behind this form, so it can't really send anything.
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <motion.div layout animate={{opacity: 1}} initial={{opacity: 0}} exit={{opacity: 0}}>
      <div className='bg-contact'>
        <iframe className='iframe__map' src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d95867.67066591202!2d69.36330240000001!3d41.3335552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sru!2s!4v1645118541913!5m2!1sru!2s" width="100%" height="400" allowfullscreen="" loading="lazy" title='1'></iframe>
      </div>
      <div className='container'>
        <div>
          <h1 className='contact-title'>Don’t be shy — get in touch.</h1>
          <div className='parent-second-of-container'>
            <div className='parent__contact__second'>
              <form className='child__contact__main' onSubmit={submit}>
                <div className='parent-contact__inputs'>
                  <input className='contact__input' type="text" placeholder='Your Name' />
                  <input className='contact__input' type="email" placeholder='Your E-mail' />
                </div>
                <div>
                  <textarea className='contact__input__message' placeholder='Message' />
                  <button type="submit" className='btn-contact-send'>Send</button>
                  {sent && (
                    <p className='contact-notice' role="status">
                      This form is a demo: the site has no server, so the message was not sent.
                      Please write to me on <a href={TELEGRAM} target="_blank" rel="noopener noreferrer">Telegram</a>.
                    </p>
                  )}
                </div>
              </form>
              <div>
                <div>
                  <h1 className='subtitle__contact'>Location</h1>
                  <p className='text__contact'>Tashkent, Uzbekistan</p>
                </div>
                <div className='child__title-contact'>
                  <h1 className='subtitle__contact'>Telegram</h1>
                  <p className='text__contact'><a className='contact-link' href={TELEGRAM} target="_blank" rel="noopener noreferrer">@{TELEGRAM_USER}</a></p>
                </div>
                <div className='child__title-contact'>
                  <h1 className='subtitle__contact'>Portfolio</h1>
                  <p className='text__contact'><a className='contact-link' href={PORTFOLIO} target="_blank" rel="noopener noreferrer">azizdoni.netlify.app</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Contact