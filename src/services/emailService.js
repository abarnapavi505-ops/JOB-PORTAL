import emailjs from "emailjs-com";

export const sendEmail = async (
  email,
  jobTitle
) => {

  try {

    await emailjs.send(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      {
        user_email: email,
        job_title: jobTitle
      },
      "YOUR_PUBLIC_KEY"
    );

    alert("Email Sent Successfully");

  } catch (error) {

    alert("Email Failed");

  }

};