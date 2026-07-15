import ContactInfo from './ContactInfo'
import ContactForm from './ContactForm'

function Contact() {
  return (
    <section
      id="contact"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Contact"
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  )
}

export default Contact
