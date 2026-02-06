export default function contact() {
  const container = document.createElement("div");
  container.classList.add("contactContainer");

  // LEFT DIV
  const leftDiv = document.createElement("div");
  leftDiv.classList.add("contactLeftDiv");

  const contactTitle = document.createElement("h2");
  contactTitle.innerHTML = "CONTACT<br>US";

  leftDiv.append(contactTitle);

  // RIGHT DIV
  const rightDiv = document.createElement("div");
  rightDiv.classList.add("contactRightDiv");

  // RIGHT DIV > LOCATION
  const locationDiv = document.createElement("div");
  locationDiv.classList.add("contactDiv");

  const locationTitle = document.createElement("h3");
  locationTitle.textContent = "Location";

  const locationSubDiv = document.createElement("div");
  locationSubDiv.classList.add("contactSubDiv");

  const locationSubDivTitle = document.createElement("h4");
  locationSubDivTitle.textContent = "YŪGEN";

  const location = document.createElement("p");
  location.innerHTML = "18 Rue de Verneuil<br>75007 Paris, France";

  // RIGHT DIV > RESERVATION
  const reservDiv = document.createElement("div");
  reservDiv.classList.add("contactDiv");

  const reservTitle = document.createElement("h3");
  reservTitle.textContent = "Reservation";

  const reservSubDiv = document.createElement("div");
  reservSubDiv.classList.add("contactSubDiv");

  const reserv = document.createElement("p");
  reserv.innerHTML =
    "Reservations are recommended.<br>For table bookings and private dining inquiries, please contact us directly.";

  const emailTitle = document.createElement("h4");
  emailTitle.textContent = "Email";

  const email = document.createElement("p");
  email.textContent = "reservations@yugen-paris.com";

  const phoneTitle = document.createElement("h4");
  phoneTitle.textContent = "Phone";

  const phone = document.createElement("p");
  phone.textContent = "+33 1 42 60 18 18";

  // RIGHT DIV > OPENING HOURS
  const openDiv = document.createElement("div");
  openDiv.classList.add("contactDiv");

  const openTitle = document.createElement("h3");
  openTitle.textContent = "Opening Hours";

  const openSubDiv = document.createElement("div");
  openSubDiv.classList.add("contactSubDiv");

  const days = document.createElement("h4");
  days.textContent = "Tuesday — Saturday";

  const hours = document.createElement("p");
  hours.textContent = "6:30 PM — 10:30 PM";

  // RIGHT DIV > EVENTS
  const eventDiv = document.createElement("div");
  eventDiv.classList.add("contactDiv");

  const eventTitle = document.createElement("h3");
  eventTitle.textContent = "Private Events";

  const event = document.createElement("p");
  event.innerHTML =
    "YŪGEN welcomes a limited number of private events and bespoke experiences.<br>Please contact us by email for tailored requests.";

  // ASSEMBLAGE RIGHT DIV
  locationSubDiv.append(locationSubDivTitle, location);
  locationDiv.append(locationTitle, locationSubDiv);

  reservSubDiv.append(reserv, emailTitle, email, phoneTitle, phone);
  reservDiv.append(reservTitle, reservSubDiv);

  openSubDiv.append(days, hours);
  openDiv.append(openTitle, openSubDiv);

  eventDiv.append(eventTitle, event);

  // GENERAL ASSEMBLAGE
  rightDiv.append(locationDiv, reservDiv, openDiv, eventDiv);
  container.append(leftDiv, rightDiv);
  return container;
}
