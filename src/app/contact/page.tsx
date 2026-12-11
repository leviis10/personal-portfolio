import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

import ContactMeForm from "./components/ContactMeForm";

function Contact() {
  return (
    <>
      <h1 className="mb-3 text-center font-primary">Contact Me</h1>
      <ContactMeForm />
      <div className="flex flex-col px-4">
        <Link href="https://www.linkedin.com/in/levi-sutantio" target="_blank">
          <FontAwesomeIcon icon={faSquareLinkedin} /> Levi Indrajaya Sutantio
        </Link>
        <Link href="https://github.com/leviis10" target="_blank">
          <FontAwesomeIcon icon={faGithub} /> leviis10
        </Link>
      </div>
    </>
  );
}

export default Contact;
