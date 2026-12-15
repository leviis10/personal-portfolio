"use client";

import { MailIcon, SendIcon, TagIcon } from "lucide-react";
import React, { SubmitEventHandler, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

function ContactMeForm() {
  const [emailInput, setEmailInput] = useState("");
  const [subjectInput, setSubjectInput] = useState("");
  const [messageInput, setMessageInput] = useState("");

  // TODO: Make it to really send an email
  const handleSendEmail: SubmitEventHandler<HTMLFormElement> = function (e) {
    e.preventDefault();
    const request = {
      email: emailInput,
      subject: subjectInput,
      message: messageInput,
    };
    console.log(request);
  };

  // TODO: Handle form validation error
  return (
    <form className="container flex flex-col gap-4" onSubmit={handleSendEmail}>
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="email"
            placeholder="johndoe@example.com"
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
          />
          <InputGroupAddon align="inline-start">
            <MailIcon />
          </InputGroupAddon>
        </InputGroup>
      </Field>

      <Field>
        <FieldLabel htmlFor="subject">Subject</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="subject"
            value={subjectInput}
            onChange={(e) => setSubjectInput(e.target.value)}
          />
          <InputGroupAddon align="inline-start">
            <TagIcon />
          </InputGroupAddon>
        </InputGroup>
      </Field>

      <Field>
        <FieldLabel htmlFor="message">Message</FieldLabel>
        <Textarea
          id="message"
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
        />
      </Field>

      <Button type="submit">
        <SendIcon data-icon="inline-start" /> Send
      </Button>
    </form>
  );
}

export default ContactMeForm;
