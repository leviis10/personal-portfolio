import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

import ContactMeForm from "./_components/ContactMeForm";

function Contact() {
  return (
    <>
      <h1 className="heading-primary mb-3 text-center">Contact Me</h1>
      <div className="flex flex-col gap-8">
        <ContactMeForm />
        <div className="container flex flex-col">
          <Link
            href="https://www.linkedin.com/in/levi-sutantio"
            target="_blank"
          >
            <FontAwesomeIcon icon={faSquareLinkedin} /> Levi Indrajaya Sutantio
          </Link>
          <Link href="https://github.com/leviis10" target="_blank">
            <FontAwesomeIcon icon={faGithub} /> leviis10
          </Link>
        </div>
      </div>
    </>
  );
}

export default Contact;
