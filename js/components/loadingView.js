
function createBird(color, wingColor, className) {
  const bird = document.createElement("span");
  bird.classList.add("weather-loading__bird", className);

  bird.innerHTML = `
    <svg
      viewBox="0 0 120 110"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Petit oiseau animé"
    >
      <!-- Queue -->
      <path
        d="M22 65 L5 55 L15 78 L25 75"
        fill="${wingColor}"
        stroke="#35445C"
        stroke-width="3"
        stroke-linejoin="round"
      />

      <!-- Body -->
      <ellipse
        cx="57"
        cy="65"
        rx="38"
        ry="29"
        fill="${color}"
        stroke="#35445C"
        stroke-width="3"
      />

      <!-- Belly -->
      <ellipse
        cx="67"
        cy="76"
        rx="22"
        ry="16"
        fill="#FFF8E9"
      />

      <!-- Wing -->
      <g class="weather-loading__wing">
        <path
          d="M42 60 Q48 22 82 43 Q96 60 72 72 Q54 75 42 60"
          fill="${wingColor}"
          stroke="#35445C"
          stroke-width="3"
          stroke-linejoin="round"
        />
      </g>

      <!-- Head -->
      <circle
        cx="76"
        cy="34"
        r="25"
        fill="${color}"
        stroke="#35445C"
        stroke-width="3"
      />

      <!-- Eye -->
      <circle cx="85" cy="30" r="4" fill="#26354A"/>
      <circle cx="86" cy="29" r="1.5" fill="white"/>

      <!-- Beak -->
      <path
        d="M99 38 L116 44 L99 49 Z"
        fill="#FFAD42"
        stroke="#35445C"
        stroke-width="2"
        stroke-linejoin="round"
      />

      <!-- Feet -->
      <path
        d="M48 91 L46 100 M46 100 L39 103 M46 100 L52 103
           M70 92 L69 100 M69 100 L62 103 M69 100 L76 103"
        fill="none"
        stroke="#D98242"
        stroke-width="3"
        stroke-linecap="round"
      />
    </svg>
  `;

  return bird;
}

export function renderLoading() {
  const container = document.createElement("div");
  container.classList.add("weather-loading");
  container.setAttribute("role", "status");
  container.setAttribute("aria-live", "polite");

  const animation = document.createElement("div");
  animation.classList.add("weather-loading__birds");

  const birds = [
    {
      color: "#64B5F6",
      wing: "#318CE7",
      className: "weather-loading__bird--one",
    },
    {
      color: "#FFD76A",
      wing: "#F5A623",
      className: "weather-loading__bird--two",
    },
    {
      color: "#FF9999",
      wing: "#E87979",
      className: "weather-loading__bird--three",
    },
  ];

  birds.forEach(function (item) {
    animation.appendChild(
      createBird(item.color, item.wing, item.className),
    );
  });

  const message = document.createElement("p");
  message.classList.add("weather-loading__message");
  message.textContent = "Les oiseaux recherchent la météo...";

  container.appendChild(animation);
  container.appendChild(message);

  return container;
}
