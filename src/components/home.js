import chefImg from "../assets/images/chefjapanese1.jpg";
import teamImg from "../assets/images/team1.jpg";
import barImg from "../assets/images/cocktail1.jpg";
import restImg from "../assets/images/restaurant1.jpg";

export default function home() {
  const container = document.createElement("div");
  container.classList.add("homeContainer");

  // HERO
  const hero = document.createElement("section");
  hero.classList.add("hero");

  const heroInner = document.createElement("div");
  heroInner.classList.add("hero-inner");

  // INTRO
  const intro = document.createElement("div");
  intro.classList.add("intro");

  const title = document.createElement("h2");
  title.textContent = "YŪGEN 幽玄";

  const defDiv = document.createElement("div");
  defDiv.classList.add("defDiv");

  const def = document.createElement("p");
  def.textContent = "A profound sense of subtle beauty.";

  const defEnd = document.createElement("p");
  defEnd.textContent = "Yugen celebrates what is felt rather than shown.";

  defDiv.append(def, defEnd);
  intro.append(title, defDiv);

  heroInner.append(intro);
  hero.append(heroInner);

  // INFO SECTION
  const infoSection = document.createElement("section");
  infoSection.classList.add("infoSection");

  // INFO SECTION > CHEF

  const chefSection = document.createElement("div");
  chefSection.classList.add("infoSect");

  const chefImage = document.createElement("img");
  chefImage.src = chefImg;
  chefImage.alt = "Yūgen Chef";
  chefImage.classList.add("infoImage");

  const chefBio = document.createElement("div");
  chefBio.classList.add("infoBio");

  const chefTitle = document.createElement("h3");
  chefTitle.textContent = "Chef Akira Watanabe";

  const chefDescr = document.createElement("div");
  chefDescr.classList.add("infoDescr");

  const chefPOne = document.createElement("p");
  chefPOne.textContent =
    "Chef Akira Watanabe’s cuisine is built on restraint, precision, and deep respect for seasonal ingredients. Trained in Tokyo, he developed his philosophy in kitchens where technique serves silence rather than spectacle. His approach favors clarity of flavor, balance, and a deliberate absence of excess.";

  const chefPTwo = document.createElement("p");
  chefPTwo.textContent =
    "Each dish is composed with careful intention, allowing the natural character of the product to remain central. Rather than transforming ingredients, Chef Watanabe seeks to reveal them — highlighting texture, temperature, and subtle contrasts that unfold gradually.";

  const chefPThree = document.createElement("p");
  chefPThree.textContent =
    "At YŪGEN, his cooking reflects a belief that true gastronomy lies in what is felt more than what is shown. Through simplicity and discipline, he invites guests into a quiet, immersive experience where every element exists for a reason.";

  chefDescr.append(chefPOne, chefPTwo, chefPThree);
  chefBio.append(chefTitle, chefDescr);
  chefSection.append(chefImage, chefBio);

  // INFO SECTION > TEAM

  const teamSection = document.createElement("section");
  teamSection.classList.add("infoSect");

  const teamImage = document.createElement("img");
  teamImage.src = teamImg;
  teamImage.alt = "Yūgen Team";
  teamImage.classList.add("infoImage");

  const teamBio = document.createElement("div");
  teamBio.classList.add("infoBio");

  const teamTitle = document.createElement("h3");
  teamTitle.textContent = "Our People";

  const teamDescr = document.createElement("div");
  teamDescr.classList.add("infoDescr");

  const teamPOne = document.createElement("p");
  teamPOne.textContent =
    "At YŪGEN, the team works in quiet harmony, guided by a shared respect for craft, precision, and intention. Each member brings a deep understanding of their role, valuing consistency and attention to detail over speed or spectacle. The kitchen functions as a collective — disciplined, focused, and deeply connected to the rhythm of service.";

  const teamPTwo = document.createElement("p");
  teamPTwo.textContent =
    "Beyond technique, the team believes that hospitality is built through care and presence. From preparation to the final plate, every gesture is deliberate, every decision purposeful. Together, they create an experience where simplicity becomes meaningful, and where guests are invited to slow down, observe, and feel.";

  teamDescr.append(teamPOne, teamPTwo);
  teamBio.append(teamTitle, teamDescr);
  teamSection.append(teamBio, teamImage);

  // INFO SECTION > BAR

  const barSection = document.createElement("section");
  barSection.classList.add("infoSect");

  const barImage = document.createElement("img");
  barImage.src = barImg;
  barImage.alt = "Yūgen Bar";
  barImage.classList.add("infoImage");

  const barBio = document.createElement("div");
  barBio.classList.add("infoBio");

  const barTitle = document.createElement("h3");
  barTitle.textContent = "The Bar";

  const barDescr = document.createElement("div");
  barDescr.classList.add("infoDescr");

  const barPOne = document.createElement("p");
  barPOne.textContent =
    "The bar at YŪGEN follows the same philosophy as the kitchen: a deep respect for quality, balance, and simplicity. Each drink is crafted using carefully selected spirits, seasonal produce, and house-made elements, allowing flavors to remain clear and purposeful.";

  const barPTwo = document.createElement("p");
  barPTwo.textContent =
    "Guided by expertise rather than trends, the bar evolves with the seasons, refining classic combinations through thoughtful technique. Every cocktail is prepared with precision and restraint, offering guests a quiet, refined experience where craftsmanship and season come together naturally.";

  barDescr.append(barPOne, barPTwo);
  barBio.append(barTitle, barDescr);
  barSection.append(barImage, barBio);

  // INFO SECTION > RESTAURANT

  const restSection = document.createElement("section");
  restSection.classList.add("infoSect");

  const restImage = document.createElement("img");
  restImage.src = restImg;
  restImage.alt = "Yūgen Restaurant";
  restImage.classList.add("infoImage");

  const restBio = document.createElement("div");
  restBio.classList.add("infoBio");

  const restTitle = document.createElement("h3");
  restTitle.textContent = "Our Restaurant";

  const restDescr = document.createElement("div");
  restDescr.classList.add("infoDescr");

  const restPOne = document.createElement("p");
  restPOne.textContent =
    "The dining room at YŪGEN is designed as a quiet, considered space where atmosphere enhances the experience without distraction. Natural materials, soft light, and balanced proportions create a setting that invites guests to slow down and remain present.";

  const restPTwo = document.createElement("p");
  restPTwo.textContent =
    "Service is guided by attentiveness and discretion. The team moves with purpose and care, ensuring that each moment feels effortless, allowing the focus to remain on the food, the conversation, and the feeling of being fully at ease.";

  restDescr.append(restPOne, restPTwo);
  restBio.append(restTitle, restDescr);
  restSection.append(restBio, restImage);

  // ASSEMBLAGE
  infoSection.append(chefSection, teamSection, barSection, restSection);
  container.append(hero, infoSection);
  return container;
}
