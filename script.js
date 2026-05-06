const profileForm = document.querySelector("#profileForm");
const infoPlace = document.querySelector("#infoPlace");
const modeChanger = document.querySelector("#modeChanger");

profileForm.addEventListener("submit", showProfileInfo);

function showProfileInfo(event) {
  event.preventDefault();

  const surname = document.querySelector("#surnameInput").value;
  const userName = document.querySelector("#nameInput").value;
  const email = document.querySelector("#emailInput").value;
  const phone = document.querySelector("#phoneInput").value;

  infoPlace.innerHTML = `
    <div class="result-box">
      <h2>Введенная информация</h2>
      <p><b>Фамилия:</b> ${surname}</p>
      <p><b>Имя:</b> ${userName}</p>
      <p><b>Электронная почта:</b> ${email}</p>
      <p><b>Телефон:</b> ${phone}</p>
    </div>
  `;
}

modeChanger.addEventListener("click", changePageMode);

function changePageMode() {
  document.body.classList.toggle("page-light");
  document.body.classList.toggle("page-dark");

  if (document.body.classList.contains("page-dark")) {
    modeChanger.textContent = "Светлая тема";
  } else {
    modeChanger.textContent = "Темная тема";
  }
}