export function buildAbout() {
  const contentDiv = document.getElementById("content");
  const aboutDiv = document.createElement("div");
  aboutDiv.classList.add("about");

  const aboutHeader = document.createElement("h2");
  aboutHeader.textContent = "About Us";
  aboutDiv.appendChild(aboutHeader);

  const aboutText = document.createElement("p");
  aboutText.id = "about-text";
  aboutText.textContent =
    "Welcome to The Restaurant, where we serve quality meals with a touch of love and passion. Our chefs use the finest ingredients to create dishes that will tantalize your taste buds. Join us for an unforgettable dining experience!";
  aboutDiv.appendChild(aboutText);

  const contactInfo = document.createElement("div");
  contactInfo.id = "contact-info";

  const emailIcon = document.createElement("img");
  emailIcon.src = "https://img.icons8.com/ios-filled/50/000000/email-open.png";
  emailIcon.alt = "Email Icon";
  emailIcon.classList.add("email-icon");
  contactInfo.appendChild(emailIcon);

  const emailText = document.createElement("p");
  emailText.textContent = "Email: tr@therestaurant.co.in";
  contactInfo.appendChild(emailText);

  const phoneIcon = document.createElement("img");
  phoneIcon.src = "https://img.icons8.com/ios-filled/50/000000/phone.png";
  phoneIcon.alt = "Phone Icon";
  phoneIcon.classList.add("phone-icon");
  contactInfo.appendChild(phoneIcon);

  const phoneText = document.createElement("p");
  phoneText.textContent = "Phone: +91-1234567890";
  contactInfo.appendChild(phoneText);

  aboutDiv.appendChild(contactInfo);

  contentDiv.appendChild(aboutDiv);
}
