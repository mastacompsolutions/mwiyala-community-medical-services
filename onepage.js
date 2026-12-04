function toggleMenu() {
  document.getElementById("navigation").classList.toggle("open");
}

document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navigation").classList.remove("open");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document
  .getElementById("appointmentForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    // Replace this with the facility's verified email address.
    const facilityEmail = "YOUR-EMAIL@example.com";

    const name = document.getElementById("fullName").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("date").value;
    const reason = document.getElementById("reason").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Website Appointment Enquiry");
    const body = encodeURIComponent(
      "Name: " +
        name +
        "\nPhone: " +
        phone +
        "\nEmail: " +
        email +
        "\nPreferred Date: " +
        date +
        "\nEnquiry Type: " +
        reason +
        "\nMessage: " +
        message,
    );

    window.location.href =
      "mailto:" + facilityEmail + "?subject=" + subject + "&body=" + body;
  });
