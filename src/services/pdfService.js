import jsPDF from "jspdf";

export const generatePDF = (
  savedJobs
) => {

  const pdf = new jsPDF();

  pdf.setFontSize(20);

  pdf.text(
    "Saved Jobs Report",
    20,
    20
  );

  let y = 40;

  savedJobs.forEach((job, index) => {

    pdf.text(
      `${index + 1}. ${job.title}`,
      20,
      y
    );

    y += 12;

    if (y > 270) {
      pdf.addPage();
      y = 20;
    }

  });

  pdf.save("saved_jobs.pdf");

};