const ContactContent = () => {
    return (
        <div className="container-md contact-content">
            
            <div className="headers">
                <h2>Contact Me</h2>
                <p>If you have any questions or inquiries, feel free to reach out!</p>
            </div>

            <div className="contact-form">
                <h1>Get in touch.</h1>
                <form action="https://formspree.io/f/mdkllayn" method="POST">
                    <label className="email-label">Your email:</label><br/>
                    <input type="email" name="email" className="email"/><br/>
                    <label className="message-label">Your message:</label><br/>
                    <textarea name="message" className="message"></textarea><br/>
                    
                    <button type="submit">Send</button>
                </form>

            </div>

        </div>
    )
}

export default ContactContent;