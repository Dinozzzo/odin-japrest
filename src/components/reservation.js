export default function reservation() {
  const container = document.createElement("div");
  container.classList.add("reservContainer");

  // LEFT DIV
  const leftDiv = document.createElement("div");
  leftDiv.classList.add("reservLeftDiv");

  const form = document.createElement("form");
  form.classList.add("form__group");

  // LEFT DIV > NAME
  const name = document.createElement("div");
  name.classList.add("formDiv");

  const nameI = document.createElement("input");
  nameI.classList.add("form__field");
  nameI.type = "text";
  nameI.id = "name";
  nameI.name = "name";
  nameI.placeholder = "John Doe";
  nameI.required = true;

  const nameL = document.createElement("label");
  nameL.classList.add("form__label");
  nameL.textContent = "* Name";
  nameL.setAttribute("for", "name");

  name.append(nameI, nameL);

  // LEFT DIV > EMAIL
  const email = document.createElement("div");
  email.classList.add("formDiv");

  const emailI = document.createElement("input");
  emailI.classList.add("form__field");
  emailI.type = "email";
  emailI.id = "email";
  emailI.name = "email";
  emailI.placeholder = "johndoe@gmail.com";
  emailI.required = true;

  const emailL = document.createElement("label");
  emailL.classList.add("form__label");
  emailL.textContent = "* Email";
  emailL.setAttribute("for", "email");

  email.append(emailI, emailL);

  // LEFT DIV > PHONE
  const phone = document.createElement("div");
  phone.classList.add("formDiv");

  const phoneI = document.createElement("input");
  phoneI.classList.add("form__field");
  phoneI.type = "tel";
  phoneI.id = "tel";
  phoneI.name = "tel";
  phoneI.required = true;
  phoneI.inputMode = "numeric";
  phoneI.pattern = "[0-9+ ]*";
  phoneI.required = true;

  const phoneL = document.createElement("label");
  phoneL.classList.add("form__label");
  phoneL.textContent = "* Phone";
  phoneL.setAttribute("for", "tel");

  phone.append(phoneI, phoneL);

  // ASSEMBLAGE  FORM
  form.append(name, email, phone);
  leftDiv.append(form);
  // RIGHT DIV
  const rightDiv = document.createElement("div");
  rightDiv.classList.add("reservRightDiv");

  const reservTitle = document.createElement("h2");
  reservTitle.innerHTML = "Reserve<br>a table";

  rightDiv.append(reservTitle);
  // GENERAL ASSEMBLAGE

  container.append(leftDiv, rightDiv);
  return container;
}
